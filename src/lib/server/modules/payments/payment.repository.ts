import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendCustomerTrackingUpdate } from "@/lib/server/modules/orders/tracking.service";
import { paymentStatuses } from "@/lib/server/modules/orders/order.status";

export { paymentStatuses };

const paymentStatusUpdateSchema = z.object({
  status: z.enum(paymentStatuses)
});

export async function createPaystackPaymentRecord(params: {
  orderId: string;
  amount: number;
  reference: string;
  rawResponse?: unknown;
}) {
  if (!hasDatabaseUrl()) {
    return {
      id: `local_payment_${Date.now()}`,
      provider: "PAYSTACK",
      method: "CARD",
      status: "PENDING",
      ...params
    };
  }

  return getPrisma().payment.upsert({
    where: { reference: params.reference },
    update: {
      rawResponse: params.rawResponse as object
    },
    create: {
      orderId: params.orderId,
      provider: "PAYSTACK",
      method: "CARD",
      amount: params.amount,
      status: "PENDING",
      reference: params.reference,
      rawResponse: params.rawResponse as object
    }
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

  return payment;
}
