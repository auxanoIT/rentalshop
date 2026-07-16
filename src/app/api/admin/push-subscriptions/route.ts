import { NextRequest } from "next/server";
import { z } from "zod";

import { requireAdminRequest } from "@/lib/server/auth/session";
import { badRequest } from "@/lib/server/errors";
import { withApiError } from "@/lib/server/http";
import {
  getAdminPushPublicKey,
  getAdminPushSubscriptionCount,
  isAdminPushConfigured,
  registerAdminPushSubscription,
  removeAdminPushSubscription
} from "@/lib/server/modules/notifications/admin-push.service";

const endpointSchema = z.string().url().refine((value) => value.startsWith("https://"), "Push endpoint must use HTTPS");
const subscriptionSchema = z.object({
  endpoint: endpointSchema,
  keys: z.object({
    p256dh: z.string().min(20).max(500),
    auth: z.string().min(8).max(200)
  })
});
const removeSchema = z.object({ endpoint: endpointSchema });

function assertSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    throw badRequest("Invalid request origin");
  }
}

export async function GET(request: NextRequest) {
  return withApiError(async () => {
    const session = await requireAdminRequest(request);
    return {
      configured: isAdminPushConfigured(),
      publicKey: getAdminPushPublicKey(),
      subscriptionCount: await getAdminPushSubscriptionCount(session.adminId)
    };
  });
}

export async function POST(request: NextRequest) {
  return withApiError(async () => {
    assertSameOrigin(request);
    const session = await requireAdminRequest(request);
    if (!isAdminPushConfigured()) throw badRequest("Admin push notifications are not configured");

    const subscription = subscriptionSchema.parse(await request.json());
    await registerAdminPushSubscription(session.adminId, subscription, request.headers.get("user-agent"));
    return { subscribed: true };
  });
}

export async function DELETE(request: NextRequest) {
  return withApiError(async () => {
    assertSameOrigin(request);
    const session = await requireAdminRequest(request);
    const { endpoint } = removeSchema.parse(await request.json());
    await removeAdminPushSubscription(session.adminId, endpoint);
    return { subscribed: false };
  });
}
