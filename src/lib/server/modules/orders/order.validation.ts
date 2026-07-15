import { z } from "zod";

import { orderStatuses, paymentStatuses } from "@/lib/server/modules/orders/order.status";

export const orderItemSchema = z.object({
  productSlug: z.string().min(1),
  quantity: z.coerce.number().int().positive()
});

const identityDocumentSchema = z.object({
  key: z.string().min(20),
  documentType: z.enum(["NIN_SLIP", "REGISTRATION_DOCUMENT", "AUTHORIZATION_LETTER", "REPRESENTATIVE_ID"]),
  fileName: z.string().min(1).max(180),
  mimeType: z.enum(["application/pdf", "image/jpeg", "image/png", "image/webp"]),
  sizeBytes: z.coerce.number().int().positive().max(8 * 1024 * 1024)
});

export const createOrderSchema = z.object({
  customerType: z.enum(["INDIVIDUAL", "COMPANY", "INSTITUTION"]),
  name: z.string().trim().min(2),
  companyName: z.string().trim().optional(),
  contactName: z.string().trim().optional(),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(20)
    .regex(/^\+?[0-9()\s-]+$/, "Enter a valid phone number")
    .refine((phone) => {
      const digitCount = phone.replace(/\D/g, "").length;
      return digitCount >= 7 && digitCount <= 15;
    }, "Phone number must contain 7 to 15 digits"),
  email: z.string().trim().email(),
  deliveryAddress: z.string().min(5),
  city: z.string().optional(),
  state: z.string().optional(),
  purpose: z.string().optional(),
  notes: z.string().optional(),
  identityToken: z.string().min(20),
  identityDocuments: z.array(identityDocumentSchema).min(1).max(3),
  rentalStartDate: z.coerce.date(),
  returnDate: z.coerce.date(),
  items: z.array(orderItemSchema).min(1),
  documentsMode: z.enum(["UPLOAD", "EMAIL_LATER"]).default("EMAIL_LATER"),
  paymentMethod: z.enum(["PAYSTACK", "BANK_TRANSFER"]).default("PAYSTACK"),
  agreementAccepted: z.literal(true)
}).superRefine((input, context) => {
  const documentTypes = new Set(input.identityDocuments.map((document) => document.documentType));
  if (documentTypes.size !== input.identityDocuments.length) {
    context.addIssue({ code: "custom", path: ["identityDocuments"], message: "Each identity document type can only be uploaded once" });
  }
  if (input.customerType === "INDIVIDUAL" && !documentTypes.has("NIN_SLIP")) {
    context.addIssue({ code: "custom", path: ["identityDocuments"], message: "A NIN slip or card is required" });
  }
  if (
    input.customerType !== "INDIVIDUAL" &&
    !(["REGISTRATION_DOCUMENT", "AUTHORIZATION_LETTER", "REPRESENTATIVE_ID"] as const).every((type) => documentTypes.has(type))
  ) {
    context.addIssue({ code: "custom", path: ["identityDocuments"], message: "Registration evidence, an authorization letter, and representative ID are required" });
  }
});

export const updateOrderSchema = z.object({
  status: z.enum(orderStatuses).optional(),
  paymentStatus: z.enum(paymentStatuses).optional(),
  adminNotes: z.string().optional()
});
