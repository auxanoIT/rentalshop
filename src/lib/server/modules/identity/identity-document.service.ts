import crypto from "node:crypto";

import { z } from "zod";

import { getPrisma } from "@/lib/server/db/prisma";
import { AppError, badRequest, rateLimited } from "@/lib/server/errors";
import { getUsableIdentityVerification } from "@/lib/server/modules/identity/identity.service";
import { createPrivateUploadUrl } from "@/lib/server/modules/storage/r2.service";

export const MAX_IDENTITY_FILE_SIZE = 8 * 1024 * 1024;
export const IDENTITY_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"] as const;

const presignSchema = z.object({
  identityToken: z.string().min(20),
  fileName: z.string().trim().min(1).max(180),
  mimeType: z.enum(IDENTITY_FILE_TYPES),
  sizeBytes: z.number().int().positive().max(MAX_IDENTITY_FILE_SIZE)
});

function safeFileName(value: string) {
  return value.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120);
}

export async function presignIdentityDocument(payload: unknown) {
  const input = presignSchema.parse(payload);
  const verification = await getUsableIdentityVerification(input.identityToken);
  if (verification.orderId) throw new AppError("Identity verification has already been used", 409, "IDENTITY_ALREADY_USED");
  const reserved = await getPrisma().identityVerification.updateMany({
    where: { id: verification.id, orderId: null, uploadCount: { lt: 6 } },
    data: { uploadCount: { increment: 1 } }
  });
  if (reserved.count !== 1) throw rateLimited("Too many document upload attempts for this identity session");

  const fileName = safeFileName(input.fileName);
  if (!fileName) throw badRequest("Enter a valid file name");
  const key = `identity-staging/${verification.id}/${crypto.randomUUID()}-${fileName}`;
  const signed = await createPrivateUploadUrl({ key, contentType: input.mimeType, expiresIn: 300 });

  return {
    ...signed,
    fileName,
    mimeType: input.mimeType,
    sizeBytes: input.sizeBytes,
    expiresIn: 300
  };
}
