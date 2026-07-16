import { NextRequest } from "next/server";

import { requireAdminRequest } from "@/lib/server/auth/session";
import { badRequest } from "@/lib/server/errors";
import { withApiError } from "@/lib/server/http";
import {
  isAdminPushConfigured,
  sendAdminPushNotification
} from "@/lib/server/modules/notifications/admin-push.service";

export async function POST(request: NextRequest) {
  return withApiError(async () => {
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) throw badRequest("Invalid request origin");

    const session = await requireAdminRequest(request);
    if (!isAdminPushConfigured()) throw badRequest("Admin push notifications are not configured");

    const result = await sendAdminPushNotification(
      {
        title: "ITShop notifications are active",
        body: "This browser will notify you when a new order or customer message arrives.",
        url: "/admin/dashboard",
        tag: `admin-push-test-${Date.now()}`
      },
      session.adminId
    );

    return { delivered: result.sent > 0 };
  });
}
