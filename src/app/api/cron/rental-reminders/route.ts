import { NextRequest, NextResponse } from "next/server";

import { withApiError } from "@/lib/server/http";
import { runRentalReturnReminderJob } from "@/lib/server/modules/orders/reminder.service";

export async function GET(request: NextRequest) {
  return withApiError(async () => {
    const secret = process.env.CRON_SECRET;
    const authHeader = request.headers.get("authorization");

    if (process.env.NODE_ENV === "production" && !secret) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (secret && authHeader !== `Bearer ${secret}`) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    return runRentalReturnReminderJob();
  });
}
