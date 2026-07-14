import { NextRequest } from "next/server";

import { created, withApiError } from "@/lib/server/http";
import { submitLeadMagnet } from "@/lib/server/modules/lead-magnets/lead-magnet.service";
import { assertRateLimit } from "@/lib/server/rate-limit";

export async function POST(request: NextRequest) {
  return withApiError(async () => {
    assertRateLimit(request, "lead-magnet", { limit: 5, windowMs: 60_000 });
    const submission = await submitLeadMagnet(await request.json());
    return created({ submission });
  });
}
