import { NextRequest } from "next/server";

import { withApiError } from "@/lib/server/http";
import { presignIdentityDocument } from "@/lib/server/modules/identity/identity-document.service";

export async function POST(request: NextRequest) {
  return withApiError(async () => ({
    upload: await presignIdentityDocument(await request.json())
  }));
}
