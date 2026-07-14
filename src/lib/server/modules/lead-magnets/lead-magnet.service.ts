import { z } from "zod";

import { badRequest, AppError } from "@/lib/server/errors";
import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendLeadMagnetEmail } from "@/lib/server/modules/notifications/resend.service";
import { getLeadMagnetForDeliveryFromSanity } from "@/lib/sanity/queries";

const leadMagnetSubmissionSchema = z.object({
  email: z.string().email().transform((value) => value.trim().toLowerCase()),
  name: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  leadMagnetId: z.string().min(1),
  source: z.string().min(1).max(80).optional()
});

function getResendMessageId(result: Awaited<ReturnType<typeof sendLeadMagnetEmail>>) {
  if ("skipped" in result && result.skipped) {
    throw new AppError("Email sending is not configured", 500, "EMAIL_NOT_CONFIGURED");
  }

  if ("error" in result && result.error) {
    throw new AppError("Unable to send the PDF email", 502, "EMAIL_SEND_FAILED", result.error);
  }

  return "data" in result ? result.data?.id : undefined;
}

export async function submitLeadMagnet(payload: unknown) {
  const input = leadMagnetSubmissionSchema.parse(payload);
  const offer = await getLeadMagnetForDeliveryFromSanity(input.leadMagnetId);

  if (!offer) {
    throw badRequest("This offer is not available right now");
  }

  const source = input.source ?? "lead_magnet_popup";
  const leadCapture = hasDatabaseUrl()
    ? await getPrisma().leadCapture.create({
        data: {
          email: input.email,
          name: input.name,
          source,
          leadMagnetId: offer.id,
          leadMagnetTitle: offer.title
        }
      })
    : {
        id: `local_lead_${Date.now()}`,
        email: input.email,
        name: input.name,
        source,
        leadMagnetId: offer.id,
        leadMagnetTitle: offer.title
      };

  try {
    const emailResult = await sendLeadMagnetEmail({
      to: input.email,
      name: input.name,
      leadCaptureId: leadCapture.id,
      title: offer.title,
      subject: offer.emailSubject,
      preview: offer.emailPreview,
      pdfUrl: offer.pdfUrl
    });
    const messageId = getResendMessageId(emailResult);

    if (hasDatabaseUrl()) {
      await getPrisma().leadCapture.update({
        where: { id: leadCapture.id },
        data: {
          status: "SENT",
          sentAt: new Date(),
          emailMessageId: messageId
        }
      });
    }

    return {
      id: leadCapture.id,
      successTitle: offer.successTitle,
      successMessage: offer.successMessage,
      delayHours: offer.delayHours
    };
  } catch (error) {
    if (hasDatabaseUrl()) {
      await getPrisma().leadCapture.update({
        where: { id: leadCapture.id },
        data: {
          status: "FAILED",
          failedAt: new Date(),
          errorMessage: error instanceof Error ? error.message : "Unknown email send error"
        }
      });
    }
    throw error;
  }
}
