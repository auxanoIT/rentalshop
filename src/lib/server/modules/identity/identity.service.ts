import crypto from "node:crypto";

import { Prisma } from "@prisma/client";
import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { AppError, badRequest, conflict, rateLimited } from "@/lib/server/errors";
import { createIdentitySessionToken, verifyIdentitySessionToken } from "@/lib/server/modules/identity/identity-token.service";
import {
  ninVerificationSchema,
  organisationVerificationSchema,
  type NinVerificationInput,
  type OrganisationVerificationInput
} from "@/lib/server/modules/identity/identity.validation";

const dojahResponseSchema = z.object({
  entity: z.object({
    first_name: z.string(),
    last_name: z.string(),
    middle_name: z.string().optional().nullable(),
    date_of_birth: z.string(),
    photo: z.string().optional(),
    phone_number: z.string().optional().nullable()
  })
});

const SESSION_MINUTES = 20;
const ATTEMPT_WINDOW_MS = 60 * 60 * 1000;

function getHashSecret() {
  const secret = process.env.DOJAH_IDENTITY_HASH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("DOJAH_IDENTITY_HASH_SECRET must be at least 32 characters");
  }
  return secret;
}

function keyedHash(value: string) {
  return crypto.createHmac("sha256", getHashSecret()).update(value).digest("hex");
}

function normalizeName(value: string) {
  return value.normalize("NFKD").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}

function parseDateOnly(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) throw badRequest("Enter a valid date of birth");
  return date;
}

function isAtLeast18(dateOfBirth: Date) {
  const today = new Date();
  const threshold = new Date(Date.UTC(today.getUTCFullYear() - 18, today.getUTCMonth(), today.getUTCDate()));
  return dateOfBirth <= threshold;
}

function expiresAt() {
  return new Date(Date.now() + SESSION_MINUTES * 60_000);
}

function safeIpHash(ipAddress: string) {
  return keyedHash(ipAddress || "unknown");
}

async function sessionResponse(verification: {
  id: string;
  requestId: string;
  status: string;
  method: string;
  failureCategory?: string | null;
  expiresAt: Date;
}) {
  if (!['VERIFIED', 'MANUAL_REVIEW'].includes(verification.status)) {
    throw conflict("Identity verification is not ready");
  }

  const identityToken = await createIdentitySessionToken({
    verificationId: verification.id,
    requestId: verification.requestId,
    status: verification.status as "VERIFIED" | "MANUAL_REVIEW",
    method: verification.method as "NIN_LOOKUP" | "ORGANISATION_DOCUMENTS"
  });

  return {
    identityToken,
    status: verification.status,
    method: verification.method,
    requiresManualReview: verification.status === "MANUAL_REVIEW",
    failureCategory: verification.failureCategory ?? undefined,
    expiresAt: verification.expiresAt.toISOString()
  };
}

async function findReusableVerification(requestId: string) {
  const existing = await getPrisma().identityVerification.findUnique({ where: { requestId } });
  if (!existing) return null;

  if (existing.expiresAt <= new Date()) {
    if (existing.status !== "EXPIRED" && !existing.orderId) {
      await getPrisma().identityVerification.update({ where: { id: existing.id }, data: { status: "EXPIRED" } });
    }
    throw conflict("Identity session expired. Start verification again.");
  }

  if (existing.status === "REJECTED") {
    throw new AppError("The NIN details did not match. Check the information and try again.", 422, "IDENTITY_MISMATCH");
  }
  if (existing.status === "PENDING") {
    throw conflict("Identity verification is already processing");
  }
  return sessionResponse(existing);
}

async function assertPersistentAttemptLimits(ninHash: string | null, ipHash: string) {
  const prisma = getPrisma();
  const since = new Date(Date.now() - ATTEMPT_WINDOW_MS);
  const [identityAttempts, ipAttempts] = await Promise.all([
    ninHash
      ? prisma.identityVerification.count({ where: { ninHash, createdAt: { gte: since } } })
      : Promise.resolve(0),
    prisma.identityVerification.count({ where: { ipHash, createdAt: { gte: since } } })
  ]);

  if (identityAttempts >= 3) throw rateLimited("Too many verification attempts for this identity. Try again later.");
  if (ipAttempts >= 5) throw rateLimited("Too many identity verification attempts. Try again later.");
}

async function createPendingNinVerification(input: NinVerificationInput, ipHash: string, ninHash: string) {
  try {
    return await getPrisma().identityVerification.create({
      data: {
        requestId: input.requestId,
        method: "NIN_LOOKUP",
        status: "PENDING",
        ninHash,
        ninLast4: input.nin.slice(-4),
        ipHash,
        submittedFirstName: input.firstName,
        submittedMiddleName: input.middleName || null,
        submittedLastName: input.lastName,
        dateOfBirth: parseDateOnly(input.dateOfBirth),
        consentAt: new Date(),
        expiresAt: expiresAt()
      }
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const reusable = await findReusableVerification(input.requestId);
      if (reusable) return null;
    }
    throw error;
  }
}

async function markTechnicalFallback(id: string, failureCategory: string, providerReference?: string) {
  return getPrisma().identityVerification.update({
    where: { id },
    data: {
      status: "MANUAL_REVIEW",
      failureCategory,
      providerReference,
      verifiedAt: new Date()
    }
  });
}

function isTechnicalStatus(status: number) {
  return [401, 402, 403, 408, 424, 429].includes(status) || status >= 500;
}

export async function verifyNinIdentity(payload: unknown, ipAddress: string) {
  if (!hasDatabaseUrl()) throw new AppError("Identity verification requires the configured database", 503, "DATABASE_REQUIRED");
  const input = ninVerificationSchema.parse(payload);
  const existing = await findReusableVerification(input.requestId);
  if (existing) return existing;

  const dateOfBirth = parseDateOnly(input.dateOfBirth);
  if (!isAtLeast18(dateOfBirth)) {
    throw new AppError("You must be at least 18 years old to rent equipment", 422, "AGE_RESTRICTED");
  }

  const ninHash = keyedHash(input.nin);
  const ipHash = safeIpHash(ipAddress);
  await assertPersistentAttemptLimits(ninHash, ipHash);
  const pending = await createPendingNinVerification(input, ipHash, ninHash);
  if (!pending) {
    const reusable = await findReusableVerification(input.requestId);
    if (reusable) return reusable;
    throw conflict("Identity verification is already processing");
  }

  if (
    process.env.DOJAH_VERIFICATION_ENABLED !== "true" ||
    !process.env.DOJAH_APP_ID ||
    !process.env.DOJAH_SECRET_KEY
  ) {
    return sessionResponse(await markTechnicalFallback(pending.id, "PROVIDER_NOT_CONFIGURED"));
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9_000);
  try {
    const baseUrl = (process.env.DOJAH_BASE_URL || "https://sandbox.dojah.io").replace(/\/$/, "");
    const url = new URL(`${baseUrl}/api/v1/kyc/nin`);
    url.searchParams.set("nin", input.nin);
    const response = await fetch(url, {
      method: "GET",
      headers: {
        AppId: process.env.DOJAH_APP_ID,
        Authorization: process.env.DOJAH_SECRET_KEY,
        Accept: "application/json"
      },
      signal: controller.signal,
      cache: "no-store"
    });
    const providerReference = response.headers.get("x-request-id") ?? response.headers.get("x-dojah-request-id") ?? undefined;

    if (!response.ok) {
      if (isTechnicalStatus(response.status)) {
        return sessionResponse(await markTechnicalFallback(pending.id, `PROVIDER_HTTP_${response.status}`, providerReference));
      }
      await getPrisma().identityVerification.update({
        where: { id: pending.id },
        data: { status: "REJECTED", failureCategory: "NIN_NOT_FOUND", providerReference }
      });
      throw new AppError("The NIN could not be verified. Check the number and try again.", 422, "IDENTITY_NOT_FOUND");
    }

    const parsed = dojahResponseSchema.safeParse(await response.json());
    if (!parsed.success) {
      return sessionResponse(await markTechnicalFallback(pending.id, "INVALID_PROVIDER_RESPONSE", providerReference));
    }

    const entity = parsed.data.entity;
    const firstNameMatch = normalizeName(input.firstName) === normalizeName(entity.first_name);
    const lastNameMatch = normalizeName(input.lastName) === normalizeName(entity.last_name);
    const dateOfBirthMatch = input.dateOfBirth === entity.date_of_birth.slice(0, 10);
    const matches = firstNameMatch && lastNameMatch && dateOfBirthMatch;
    const verification = await getPrisma().identityVerification.update({
      where: { id: pending.id },
      data: {
        status: matches ? "VERIFIED" : "REJECTED",
        firstNameMatch,
        lastNameMatch,
        dateOfBirthMatch,
        providerReference,
        failureCategory: matches ? null : "IDENTITY_MISMATCH",
        verifiedAt: new Date()
      }
    });

    if (!matches) {
      throw new AppError("The NIN details did not match. Check your name and date of birth.", 422, "IDENTITY_MISMATCH");
    }
    return sessionResponse(verification);
  } catch (error) {
    if (error instanceof AppError) throw error;
    const category = error instanceof DOMException && error.name === "AbortError" ? "PROVIDER_TIMEOUT" : "PROVIDER_UNAVAILABLE";
    return sessionResponse(await markTechnicalFallback(pending.id, category));
  } finally {
    clearTimeout(timeout);
  }
}

export async function createOrganisationIdentity(payload: unknown, ipAddress: string) {
  if (!hasDatabaseUrl()) throw new AppError("Identity verification requires the configured database", 503, "DATABASE_REQUIRED");
  const input = organisationVerificationSchema.parse(payload);
  const existing = await findReusableVerification(input.requestId);
  if (existing) return existing;
  const ipHash = safeIpHash(ipAddress);
  await assertPersistentAttemptLimits(null, ipHash);

  try {
    const verification = await getPrisma().identityVerification.create({
      data: {
        requestId: input.requestId,
        method: "ORGANISATION_DOCUMENTS",
        status: "MANUAL_REVIEW",
        ipHash,
        submittedFirstName: input.representativeFirstName,
        submittedLastName: input.representativeLastName,
        organisationName: input.organisationName,
        registrationNumber: input.registrationNumber || null,
        consentAt: new Date(),
        verifiedAt: new Date(),
        failureCategory: "ORGANISATION_MANUAL_REVIEW",
        expiresAt: expiresAt()
      }
    });
    return sessionResponse(verification);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const reusable = await findReusableVerification(input.requestId);
      if (reusable) return reusable;
    }
    throw error;
  }
}

export async function getUsableIdentityVerification(token?: string | null) {
  const session = await verifyIdentitySessionToken(token);
  const verification = await getPrisma().identityVerification.findUnique({ where: { id: session.verificationId } });
  if (
    !verification ||
    verification.requestId !== session.requestId ||
    !["VERIFIED", "MANUAL_REVIEW"].includes(verification.status) ||
    verification.expiresAt <= new Date() ||
    verification.orderId
  ) {
    throw new AppError("Identity verification session is no longer valid", 401, "IDENTITY_SESSION_INVALID");
  }
  return verification;
}
