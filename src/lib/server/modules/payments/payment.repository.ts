import { Prisma } from "@prisma/client";
import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendCustomerTrackingUpdate } from "@/lib/server/modules/orders/tracking.service";
import { paymentStatuses } from "@/lib/server/modules/orders/order.status";

export { paymentStatuses };

const paymentStatusUpdateSchema = z.object({
  status: z.enum(paymentStatuses)
});

export async function reservePaystackPaymentRecord(params: {
  orderId: string;
  amount: number;
  reference: string;
}) {
  if (!hasDatabaseUrl()) {
    return {
      created: true as const,
      payment: {
        id: `local_payment_${Date.now()}`,
        provider: "PAYSTACK",
        method: "CARD",
        status: "PENDING",
        ...params
      }
    };
  }

  try {
    const payment = await getPrisma().payment.create({
      data: {
        orderId: params.orderId,
        provider: "PAYSTACK",
        method: "CARD",
        amount: params.amount,
        status: "PENDING",
        reference: params.reference,
        rawResponse: { state: "INITIALIZING" }
      }
    });
    return { created: true as const, payment };
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2002") throw error;
    const payment = await getPrisma().payment.findUnique({ where: { reference: params.reference } });
    return { created: false as const, payment };
  }
}

export async function savePaystackInitialization(reference: string, rawResponse: unknown) {
  if (!hasDatabaseUrl()) return null;
  return getPrisma().payment.update({
    where: { reference },
    data: { rawResponse: rawResponse as object }
  });
}

export async function releasePaystackReservation(reference: string) {
  if (!hasDatabaseUrl()) return;
  await getPrisma().payment.deleteMany({
    where: { reference, status: "PENDING", rawResponse: { equals: { state: "INITIALIZING" } } }
  });
}

export async function markPaymentPaid(reference: string, rawResponse: unknown) {
  if (!hasDatabaseUrl()) {
    return { reference, status: "PAID", rawResponse };
  }

  const prisma = getPrisma();
  const existing = await prisma.payment.findUnique({
    where: { reference },
    include: { order: { include: { identityVerification: true } } }
  });
  if (!existing) return null;
  if (["REFUND_PENDING", "REFUNDED"].includes(existing.status)) return existing;
  if (existing.order.identityVerification?.status === "REJECTED") {
    const refundPayment = await prisma.payment.update({
      where: { reference },
      data: {
        status: "REFUND_PENDING",
        rawResponse: rawResponse as object,
        order: { update: { status: "REJECTED", paymentStatus: "REFUND_PENDING" } }
      }
    });
    await sendCustomerTrackingUpdate({
      orderId: refundPayment.orderId,
      key: "payment-after-identity-rejection",
      title: "Payment received - refund required",
      message: "payment was received after the identity review was declined. ITShop will arrange a manual refund.",
      eventTitle: "Payment received and refund queued",
      skipIfAlreadySent: true
    });
    return refundPayment;
  }
  if (existing.status === "PAID") return existing;
  const identityApproved = existing.order.identityVerification?.status === "ADMIN_APPROVED";
  const payment = await prisma.payment.update({
    where: { reference },
    data: {
      status: "PAID",
      rawResponse: rawResponse as object,
      order: {
        update: {
          paymentStatus: "PAID",
          status: identityApproved ? "APPROVED" : "UNDER_REVIEW"
        }
      }
    }
  });

  await sendCustomerTrackingUpdate({
    orderId: payment.orderId,
    key: "payment-paid",
    title: "Payment confirmed",
    message: "your rental payment has been confirmed.",
    eventTitle: "Payment confirmed",
    skipIfAlreadySent: true
  });

  return payment;
}

export async function listPayments() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().payment.findMany({
    include: { order: { include: { customer: true } } },
    orderBy: { createdAt: "desc" },
    take: 100
  });
}

export async function updatePaymentStatus(id: string, payload: unknown) {
  const { status } = paymentStatusUpdateSchema.parse(payload);
  const prisma = getPrisma();

  const payment = await prisma.$transaction(async (tx) => {
    const payment = await tx.payment.update({
      where: { id },
      data: { status },
      include: { order: true }
    });

    await tx.rentalOrder.update({
      where: { id: payment.orderId },
      data: {
        paymentStatus: status,
        ...(status === "PAID" ? { status: payment.order.status === "APPROVED" ? "APPROVED" : "UNDER_REVIEW" } : {})
      }
    });

    return tx.payment.findUniqueOrThrow({
      where: { id },
      include: { order: { include: { customer: true } } }
    });
  });

  if (status === "PAID") {
    await sendCustomerTrackingUpdate({
      orderId: payment.orderId,
      key: "payment-paid",
      title: "Payment confirmed",
      message: "your rental payment has been confirmed.",
      eventTitle: "Payment confirmed",
      skipIfAlreadySent: true
    });
  }
  if (status === "REFUND_PENDING") {
    await sendCustomerTrackingUpdate({
      orderId: payment.orderId,
      key: "payment-refund-pending",
      title: "Refund is being arranged",
      message: "your payment has been marked for a manual refund. ITShop will update your tracking page when it is completed.",
      eventTitle: "Refund pending",
      skipIfAlreadySent: true
    });
  }
  if (status === "REFUNDED") {
    await sendCustomerTrackingUpdate({
      orderId: payment.orderId,
      key: "payment-refunded",
      title: "Refund completed",
      message: "your rental payment has been marked as refunded.",
      eventTitle: "Refund completed",
      skipIfAlreadySent: true
    });
  }

  return payment;
}
