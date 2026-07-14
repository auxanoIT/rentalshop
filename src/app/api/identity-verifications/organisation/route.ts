import { NextRequest } from "next/server";

import { withApiError } from "@/lib/server/http";
import { createOrganisationIdentity } from "@/lib/server/modules/identity/identity.service";

function requestIp(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  return withApiError(async () => ({
    verification: await createOrganisationIdentity(await request.json(), requestIp(request))
  }));
}
