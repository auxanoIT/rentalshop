import { jwtVerify, SignJWT } from "jose";

import { unauthorized } from "@/lib/server/errors";

const issuer = "itshop-checkout";
const audience = "itshop-identity-session";

export type IdentitySession = {
  verificationId: string;
  requestId: string;
  status: "VERIFIED" | "MANUAL_REVIEW";
  method: "NIN_LOOKUP" | "ORGANISATION_DOCUMENTS";
};

function getIdentitySecret() {
  const value = process.env.DOJAH_IDENTITY_HASH_SECRET;
  if (!value || value.length < 32) {
    throw new Error("DOJAH_IDENTITY_HASH_SECRET must be at least 32 characters");
  }
  return new TextEncoder().encode(value);
}

export async function createIdentitySessionToken(session: IdentitySession) {
  return new SignJWT(session)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime("20m")
    .sign(getIdentitySecret());
}

export async function verifyIdentitySessionToken(token?: string | null): Promise<IdentitySession> {
  if (!token) throw unauthorized("Identity verification session is required");

  try {
    const { payload } = await jwtVerify(token, getIdentitySecret(), { issuer, audience });
    const status = String(payload.status);
    const method = String(payload.method);

    if (
      !payload.verificationId ||
      !payload.requestId ||
      !["VERIFIED", "MANUAL_REVIEW"].includes(status) ||
      !["NIN_LOOKUP", "ORGANISATION_DOCUMENTS"].includes(method)
    ) {
      throw new Error("Invalid identity claims");
    }

    return {
      verificationId: String(payload.verificationId),
      requestId: String(payload.requestId),
      status: status as IdentitySession["status"],
      method: method as IdentitySession["method"]
    };
  } catch {
    throw unauthorized("Identity verification session has expired or is invalid");
  }
}
