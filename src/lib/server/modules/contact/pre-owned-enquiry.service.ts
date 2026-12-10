import { Resend } from "resend";
import { z } from "zod";
import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { AppError, badRequest } from "@/lib/server/errors";
import { SALES_EMAIL, shopProducts } from "@/lib/shop";
import { formatNaira, getSiteUrl } from "@/lib/utils";
import { enquiryAcknowledgement } from "./enquiry-acknowledgement";

export const preOwnedEnquirySchema = z.object({
  submissionId: z.string().uuid(),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(25).regex(/^\+?[\d\s()-]+$/).refine(value=>{const count=value.replace(/\D/g,"").length;return count>=7 && count<=15;},"Enter a valid phone number"),
  city: z.string().trim().min(2).max(100),
  productId: z.string().max(150).optional(),
  quantity: z.coerce.number().int().min(1).max(50),
  preferredContact: z.enum(["WhatsApp", "Email", "Phone"]),
  message: z.string().trim().min(5).max(2000),
  website: z.string().max(0).optional(),
});

export async function createPreOwnedEnquiry(payload: unknown) {
  const input = preOwnedEnquirySchema.parse(payload);
  const product = input.productId ? shopProducts.find(item=>item.id===input.productId) : undefined;
  if (input.productId && !product) throw badRequest("This laptop is no longer listed. Please select another device.");
  const canEmail = Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);
  if (!hasDatabaseUrl() && !canEmail) {
    throw new AppError("The enquiry form is temporarily unavailable. Please contact us on WhatsApp or by phone.",503,"ENQUIRY_UNAVAILABLE");
  }

  const id = `preowned-${input.submissionId}`;
  const subject = `Pre-owned laptop enquiry: ${product ? `${product.model} (${product.stockId})` : "Help choosing a laptop"}`;
  const message = [
    "Pre-owned laptop purchase enquiry",
    product ? `Laptop: ${product.model}\nStock reference: ${product.stockId}\nListed price: ${formatNaira(product.price)}\nProduct: ${getSiteUrl()}/pre-owned/${product.id}` : "Laptop: Customer needs help choosing",
    `Quantity requested: ${input.quantity}`,
    `City: ${input.city}`,
    `Preferred contact: ${input.preferredContact}`,
    `Customer message:\n${input.message}`,
  ].join("\n\n");
  const data = {name:input.name,email:input.email,phone:input.phone,subject,message};
  let saved = false;
  if (hasDatabaseUrl()) {
    const record = await getPrisma().contactSubmission.upsert({where:{id},create:{id,...data},update:{}});
    if (record.email!==data.email || record.message!==data.message || record.name!==data.name || record.phone!==data.phone || record.subject!==data.subject) {
      throw badRequest("This enquiry reference has already been used. Please refresh the page and try again.");
    }
    saved = true;
  }

  let notificationSent = false;
  if (canEmail) {
    try {
      const response = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from:process.env.RESEND_FROM_EMAIL!,
        to:SALES_EMAIL,
        replyTo:input.email,
        subject,
        text:`New ITshop sales lead\nReference: ${id}\n\nName: ${input.name}\nEmail: ${input.email}\nPhone: ${input.phone}\n\n${message}`,
      },{idempotencyKey:id});
      notificationSent = Boolean(response.data?.id && !response.error);
      if (!notificationSent) console.error("Pre-owned enquiry email not accepted",{id,code:response.error?.name});
    } catch {
      console.error("Pre-owned enquiry email request failed",{id});
    }
  }
  if (!saved && !notificationSent) throw new AppError("Your enquiry could not be sent. Please try again or contact us on WhatsApp.",503,"ENQUIRY_SEND_FAILED");
  let acknowledgementSent=false;
  if(canEmail) {
    try {
      const response=await new Resend(process.env.RESEND_API_KEY).emails.send({
        from:`ITshop Sales <${SALES_EMAIL}>`,
        to:input.email,
        replyTo:SALES_EMAIL,
        subject:"We’ve received your enquiry | ITshop",
        ...enquiryAcknowledgement({name:input.name,reference:id,model:product?.model}),
      },{idempotencyKey:`${id}-acknowledgement`});
      acknowledgementSent=Boolean(response.data?.id && !response.error);
      if(!acknowledgementSent)console.error("Enquiry acknowledgement not accepted",{id,code:response.error?.name});
    } catch {
      console.error("Enquiry acknowledgement request failed",{id});
    }
  }
  return {reference:id,notificationSent,acknowledgementSent};
}
