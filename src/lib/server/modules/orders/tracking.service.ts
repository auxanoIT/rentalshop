import { randomBytes } from "crypto";

import type { NotificationChannel, NotificationStatus, TimelineVisibility } from "@prisma/client";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendOrderStatusUpdate } from "@/lib/server/modules/notifications/resend.service";
import { getSiteUrl } from "@/lib/utils";

export function createTrackingToken() {
  return randomBytes(32).toString("base64url");
}

export function getTrackingUrl(reference: string, token: string) {
  return `${getSiteUrl()}/track/${encodeURIComponent(reference)}?token=${encodeURIComponent(token)}`;
}

export async function getTrackingUrlByReference(reference: string) {
  if (!hasDatabaseUrl()) return null;

  const cleanReference = reference.trim();
  if (!cleanReference) return null;

  const prisma = getPrisma();

  const order = await prisma.rentalOrder.findFirst({
    where: {
      OR: [
        { reference: cleanReference },
        {
          payments: {
            some: { reference: cleanReference }
          }
        }
      ]
    },
    select: { reference: true, trackingToken: true }
  });

  return order ? getTrackingUrl(order.reference, order.trackingToken) : null;
}

export async function addOrderTimelineEvent(params: {
  orderId: string;
  key: string;
  title: string;
  body?: string;
  visibility?: TimelineVisibility;
}) {
  if (!hasDatabaseUrl()) return null;

  return getPrisma().orderTimelineEvent.create({
    data: {
      orderId: params.orderId,
      key: params.key,
      title: params.title,
      body: params.body,
      visibility: params.visibility ?? "CUSTOMER"
    }
  });
}

export async function recordNotificationLog(params: {
  orderId: string;
  key: string;
  channel?: NotificationChannel;
  recipient: string;
  status: NotificationStatus;
  messageId?: string;
  errorMessage?: string;
}) {
  if (!hasDatabaseUrl()) return null;

  return getPrisma().notificationLog.upsert({
    where: {
      orderId_key_channel_recipient: {
        orderId: params.orderId,
        key: params.key,
        channel: params.channel ?? "EMAIL",
        recipient: params.recipient
      }
    },
    update: {
      status: params.status,
      messageId: params.messageId,
      errorMessage: params.errorMessage,
      sentAt: params.status === "SENT" ? new Date() : undefined
    },
    create: {
      orderId: params.orderId,
      key: params.key,
      channel: params.channel ?? "EMAIL",
      recipient: params.recipient,
      status: params.status,
      messageId: params.messageId,
      errorMessage: params.errorMessage,
      sentAt: params.status === "SENT" ? new Date() : undefined
    }
  });
}

export async function hasNotificationLog(params: {
  orderId: string;
  key: string;
  channel?: NotificationChannel;
  recipient: string;
}) {
  if (!hasDatabaseUrl()) return false;

  const log = await getPrisma().notificationLog.findUnique({
    where: {
      orderId_key_channel_recipient: {
        orderId: params.orderId,
        key: params.key,
        channel: params.channel ?? "EMAIL",
        recipient: params.recipient
      }
    },
    select: { id: true }
  });

  return Boolean(log);
}

export async function getPublicTrackedOrder(reference: string, token: string) {
  if (!hasDatabaseUrl()) return null;

  try {
    return await getPrisma().rentalOrder.findFirst({
      where: { reference, trackingToken: token },
      include: {
        customer: true,
        items: { include: { variant: { include: { product: { include: { images: true } } } } } },
        payments: true,
        documents: true,
        identityVerification: {
          select: { status: true, method: true, failureCategory: true, verifiedAt: true, reviewedAt: true }
        },
        delivery: true,
        returnRecord: true,
        timelineEvents: {
          where: { visibility: "CUSTOMER" },
          orderBy: { occurredAt: "asc" }
        }
      }
    });
  } catch {
    return null;
  }
}

export async function sendCustomerTrackingUpdate(params: {
  orderId: string;
  key: string;
  title: string;
  message: string;
  eventTitle?: string;
  skipIfAlreadySent?: boolean;
}) {
  if (!hasDatabaseUrl()) return { skipped: true };

  const prisma = getPrisma();
  const order = await prisma.rentalOrder.findUnique({
    where: { id: params.orderId },
    include: { customer: true }
  });
  if (!order) return { skipped: true };

  if (
    params.skipIfAlreadySent &&
    (await hasNotificationLog({
      orderId: order.id,
      key: params.key,
      recipient: order.customer.email
    }))
  ) {
    return { skipped: true };
  }

  await addOrderTimelineEvent({
    orderId: order.id,
    key: params.key,
    title: params.eventTitle ?? params.title,
    body: params.message
  });

  try {
    const result = await sendOrderStatusUpdate({
      to: order.customer.email,
      name: order.customer.name,
      reference: order.reference,
      title: params.title,
      message: params.message,
      trackingUrl: getTrackingUrl(order.reference, order.trackingToken),
      idempotencyKey: `${params.key}-${order.reference}`
    });

    await recordNotificationLog({
      orderId: order.id,
      key: params.key,
      recipient: order.customer.email,
      status: "skipped" in result ? "SKIPPED" : "SENT",
      messageId:
        "data" in result && result.data && typeof result.data === "object" && "id" in result.data
          ? String(result.data.id)
          : undefined
    });

    return result;
  } catch (error) {
    await recordNotificationLog({
      orderId: order.id,
      key: params.key,
      recipient: order.customer.email,
      status: "FAILED",
      errorMessage: error instanceof Error ? error.message : "Unable to send tracking email"
    });

    return { failed: true };
  }
}
