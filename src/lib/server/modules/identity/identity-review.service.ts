import { z } from "zod";

import { getPrisma } from "@/lib/server/db/prisma";
import { notFound } from "@/lib/server/errors";
import { sendCustomerTrackingUpdate } from "@/lib/server/modules/orders/tracking.service";

const reviewSchema = z.object({
  action: z.enum(["APPROVE", "REJECT", "REQUEST_RESUBMISSION"]),
  adminNote: z.string().trim().max(1000).optional()
});

export async function reviewIdentityVerification(params: {
  orderId: string;
  adminId: string;
  payload: unknown;
}) {
  const input = reviewSchema.parse(params.payload);
  const prisma = getPrisma();
  const current = await prisma.rentalOrder.findUnique({
    where: { id: params.orderId },
    include: { identityVerification: true, documents: true, payments: true }
  });
  if (!current?.identityVerification) throw notFound("Identity verification not found");
  const paid = current.paymentStatus === "PAID" || current.payments.some((payment) => payment.status === "PAID");

  const result = await prisma.$transaction(async (tx) => {
    if (input.action === "APPROVE") {
      await tx.identityVerification.update({
        where: { id: current.identityVerification!.id },
        data: {
          status: "ADMIN_APPROVED",
          reviewedAt: new Date(),
          reviewedByAdminId: params.adminId,
          adminNote: input.adminNote
        }
      });
      await tx.customerDocument.updateMany({
        where: { identityVerificationId: current.identityVerification!.id },
        data: { reviewStatus: "VALID", adminNote: input.adminNote }
      });
      return tx.rentalOrder.update({
        where: { id: current.id },
        data: { status: paid ? "APPROVED" : "UNDER_REVIEW" }
      });
    }

    if (input.action === "REJECT") {
      await tx.identityVerification.update({
        where: { id: current.identityVerification!.id },
        data: {
          status: "REJECTED",
          reviewedAt: new Date(),
          reviewedByAdminId: params.adminId,
          adminNote: input.adminNote
        }
      });
      await tx.customerDocument.updateMany({
        where: { identityVerificationId: current.identityVerification!.id },
        data: { reviewStatus: "INVALID", adminNote: input.adminNote }
      });
      if (paid) {
        await tx.payment.updateMany({
          where: { orderId: current.id, status: "PAID" },
          data: { status: "REFUND_PENDING" }
        });
      }
      return tx.rentalOrder.update({
        where: { id: current.id },
        data: { status: "REJECTED", paymentStatus: paid ? "REFUND_PENDING" : current.paymentStatus }
      });
    }

    await tx.identityVerification.update({
      where: { id: current.identityVerification!.id },
      data: {
        status: "MANUAL_REVIEW",
        reviewedAt: new Date(),
        reviewedByAdminId: params.adminId,
        adminNote: input.adminNote
      }
    });
    await tx.customerDocument.updateMany({
      where: { identityVerificationId: current.identityVerification!.id },
      data: { reviewStatus: "NEEDS_RESUBMISSION", adminNote: input.adminNote }
    });
    return tx.rentalOrder.update({ where: { id: current.id }, data: { status: "DOCUMENTS_REQUIRED" } });
  });

  const messages = {
    APPROVE: {
      key: "identity-admin-approved",
      title: "Identity approved",
      eventTitle: "Identity documents approved",
      message: "your identity documents have been approved. Your rental can proceed to fulfilment review."
    },
    REJECT: {
      key: "identity-admin-rejected",
      title: paid ? "Identity review declined - refund required" : "Identity review declined",
      eventTitle: paid ? "Identity declined and refund queued" : "Identity review declined",
      message: paid
        ? "your identity documents were not approved. Your payment is marked for refund and ITShop will complete it manually."
        : "your identity documents were not approved. Contact ITShop if you need clarification."
    },
    REQUEST_RESUBMISSION: {
      key: "identity-resubmission-required",
      title: "Identity document needs resubmission",
      eventTitle: "Identity document resubmission required",
      message: "ITShop needs clearer or corrected identity documents before the rental can proceed."
    }
  } as const;
  await sendCustomerTrackingUpdate({
    orderId: current.id,
    ...messages[input.action],
    skipIfAlreadySent: true
  });

  return result;
}
