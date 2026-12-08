import { NextRequest } from "next/server";
import { created, withApiError } from "@/lib/server/http";
import { assertRateLimit } from "@/lib/server/rate-limit";
import { createPreOwnedEnquiry } from "@/lib/server/modules/contact/pre-owned-enquiry.service";

export async function POST(request: NextRequest) {
  return withApiError(async()=>{
    assertRateLimit(request,"pre-owned-enquiry",{limit:5,windowMs:60_000});
    return created(await createPreOwnedEnquiry(await request.json()));
  });
}
