import crypto from "node:crypto";

import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { badRequest, conflict, notFound, unauthorized } from "@/lib/server/errors";
import {
  markPaymentPaid,
  releasePaystackReservation,
  reservePaystackPaymentRecord,
  savePaystackInitialization
} from "@/lib/server/modules/payments/payment.repository";

export const paystackInitiateSchema = z.object({
  orderId: z.string().min(1),
  checkoutToken: z.string().min(20)
});

export async function initiatePaystackPayment(payload: unknown) {
  const input = paystackInitiateSchema.parse(payload);
  let amount = 0;
  let email = "";
  let orderReference = "";
  if (hasDatabaseUrl()) {
    const order = await getPrisma().rentalOrder.findUnique({
      where: { id: input.orderId },
      include: {
        customer: { select: { email: true } },
        identityVerification: { select: { status: true } },
        payments: { where: { provider: "PAYSTACK" }, orderBy: { createdAt: "desc" }, take: 1 }
      }
    });
    if (!order) throw notFound("Order not found");
    if (order.trackingToken !== input.checkoutToken) throw unauthorized("Invalid checkout session");
    if (!order.identityVerification || !["VERIFIED", "MANUAL_REVIEW", "ADMIN_APPROVED"].includes(order.identityVerification.status)) {
      throw conflict("Identity review must be prepared before payment");
    }
    if (order.paymentStatus === "PAID" || order.payments.some((payment) => payment.status === "PAID")) {
      throw conflict("This order has already been paid");
    }
    const pendingPayment = order.payments.find((payment) => payment.status === "PENDING");
    if (pendingPayment?.rawResponse && typeof pendingPayment.rawResponse === "object") {
      const response = pendingPayment.rawResponse as { data?: { authorization_url?: unknown } };
      if (typeof response.data?.authorization_url === "string") {
        return { reference: pendingPayment.reference, authorizationUrl: response.data.authorization_url, reused: true };
      }
    }
    amount = Number(order.total);
    email = order.customer.email;
    orderReference = order.reference;
  } else {
    throw new Error("DATABASE_URL is required to initialize payment");
  }
  const reference = `PS-${orderReference}`;
  const reservation = await reservePaystackPaymentRecord({ orderId: input.orderId, amount, reference });
  if (!reservation.created) {
    const rawResponse = reservation.payment?.rawResponse;
    if (rawResponse && typeof rawResponse === "object") {
      const response = rawResponse as { data?: { authorization_url?: unknown } };
      if (typeof response.data?.authorization_url === "string") {
        return { reference, authorizationUrl: response.data.authorization_url, reused: true };
      }
    }
    throw conflict("Payment initialization is already in progress. Try again shortly.");
  }

  if (!process.env.PAYSTACK_SECRET_KEY) {
    if (process.env.NODE_ENV === "production") {
      await releasePaystackReservation(reference);
      throw new Error("PAYSTACK_SECRET_KEY is required in production");
    }
    await markPaymentPaid(reference, { mock: true });
    return {
      reference,
      authorizationUrl: `/payment/success?paystackReference=${encodeURIComponent(reference)}`,
      mock: true
    };
  }

  let response: Response;
  let data: Record<string, unknown>;
  try {
    response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        amount: Math.round(amount * 100),
        reference,
        callback_url: `${process.env.NEXT_PUBLIC_SITE_URL}/payment/success?paystackReference=${encodeURIComponent(reference)}`
      })
    });
    data = await response.json();
  } catch (error) {
    await releasePaystackReservation(reference);
    throw error;
  }
  if (!response.ok || !data.status) {
    await releasePaystackReservation(reference);
    throw badRequest("Unable to initialize Paystack payment", data);
  }

  await savePaystackInitialization(reference, data);

  return {
    reference,
    authorizationUrl: (data.data as { authorization_url: string }).authorization_url
  };
}

export function verifyPaystackSignature(rawBody: string, signature?: string | null) {
  if (!process.env.PAYSTACK_WEBHOOK_SECRET) {
    return process.env.NODE_ENV !== "production";
  }

  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");

  return hash === signature;
}

export async function handlePaystackWebhook(rawBody: string, signature?: string | null) {
  if (!verifyPaystackSignature(rawBody, signature)) {
    throw badRequest("Invalid Paystack webhook signature");
  }

  const event = JSON.parse(rawBody);
  if (event.event === "charge.success" && event.data?.reference) {
    await markPaymentPaid(event.data.reference, event);
  }

  return { received: true };
}
