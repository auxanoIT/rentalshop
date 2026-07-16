import webpush from "web-push";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";

export type AdminPushPayload = {
  title: string;
  body: string;
  url: string;
  tag: string;
};

export type AdminPushSubscriptionInput = {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
};

function getPushConfiguration() {
  const publicKey = process.env.WEB_PUSH_VAPID_PUBLIC_KEY?.trim();
  const privateKey = process.env.WEB_PUSH_VAPID_PRIVATE_KEY?.trim();
  const subject = process.env.WEB_PUSH_SUBJECT?.trim();

  if (!publicKey || !privateKey || !subject) return null;
  return { publicKey, privateKey, subject };
}

export function isAdminPushConfigured() {
  return Boolean(getPushConfiguration() && hasDatabaseUrl());
}

export function getAdminPushPublicKey() {
  return getPushConfiguration()?.publicKey ?? null;
}

export async function getAdminPushSubscriptionCount(adminUserId: string) {
  if (!hasDatabaseUrl()) return 0;
  return getPrisma().adminPushSubscription.count({ where: { adminUserId } });
}

export async function registerAdminPushSubscription(
  adminUserId: string,
  subscription: AdminPushSubscriptionInput,
  userAgent?: string | null
) {
  return getPrisma().adminPushSubscription.upsert({
    where: { endpoint: subscription.endpoint },
    create: {
      adminUserId,
      endpoint: subscription.endpoint,
      p256dh: subscription.keys.p256dh,
      auth: subscription.keys.auth,
      userAgent: userAgent?.slice(0, 500) || null
    },
    update: {
      adminUserId,
      p256dh: subscription.keys.p256dh,
      auth: subscription.keys.auth,
      userAgent: userAgent?.slice(0, 500) || null
    }
  });
}

export async function removeAdminPushSubscription(adminUserId: string, endpoint: string) {
  return getPrisma().adminPushSubscription.deleteMany({
    where: { adminUserId, endpoint }
  });
}

function statusCode(error: unknown) {
  if (!error || typeof error !== "object" || !("statusCode" in error)) return null;
  return typeof error.statusCode === "number" ? error.statusCode : null;
}

export async function sendAdminPushNotification(payload: AdminPushPayload, adminUserId?: string) {
  const configuration = getPushConfiguration();
  if (!configuration || !hasDatabaseUrl()) return { sent: 0, skipped: true };

  webpush.setVapidDetails(configuration.subject, configuration.publicKey, configuration.privateKey);

  const prisma = getPrisma();
  const subscriptions = await prisma.adminPushSubscription.findMany({
    where: {
      ...(adminUserId ? { adminUserId } : {}),
      adminUser: { isActive: true }
    },
    orderBy: { updatedAt: "desc" },
    take: 100
  });

  if (subscriptions.length === 0) return { sent: 0, skipped: true };

  const results = await Promise.allSettled(
    subscriptions.map(async (subscription) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: subscription.endpoint,
            keys: { p256dh: subscription.p256dh, auth: subscription.auth }
          },
          JSON.stringify(payload),
          { TTL: 300, urgency: "high", timeout: 5_000 }
        );
        await prisma.adminPushSubscription.update({
          where: { id: subscription.id },
          data: { lastNotifiedAt: new Date() }
        });
        return true;
      } catch (error) {
        if ([404, 410].includes(statusCode(error) ?? 0)) {
          await prisma.adminPushSubscription.delete({ where: { id: subscription.id } }).catch(() => undefined);
        }
        throw error;
      }
    })
  );

  return {
    sent: results.filter((result) => result.status === "fulfilled").length,
    failed: results.filter((result) => result.status === "rejected").length
  };
}
