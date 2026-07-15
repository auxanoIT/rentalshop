import {
  CopyObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

let client: S3Client | null = null;

function getR2Client() {
  if (!client) {
    client = new S3Client({
      region: "auto",
      endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID ?? "",
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY ?? ""
      }
    });
  }

  return client;
}

export function hasR2Config() {
  return Boolean(process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY);
}

export async function uploadPrivateObject(params: {
  key: string;
  body: Buffer;
  contentType: string;
}) {
  if (!hasR2Config()) {
    return {
      key: params.key,
      bucket: process.env.R2_PRIVATE_BUCKET ?? "itshop-private",
      mock: true
    };
  }

  const bucket = process.env.R2_PRIVATE_BUCKET ?? "itshop-private";
  await getR2Client().send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: params.key,
      Body: params.body,
      ContentType: params.contentType
    })
  );

  return { key: params.key, bucket };
}

export async function uploadPublicObject(params: {
  key: string;
  body: Buffer;
  contentType: string;
  cacheControl?: string;
}) {
  if (!hasR2Config()) {
    throw new Error("Cloudflare R2 is not configured for public product uploads.");
  }

  const bucket = process.env.R2_PUBLIC_BUCKET ?? "itshop-public";
  await getR2Client().send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: params.key,
      Body: params.body,
      ContentType: params.contentType,
      CacheControl: params.cacheControl ?? "public, max-age=31536000, immutable"
    })
  );

  const baseUrl = process.env.R2_PUBLIC_BASE_URL?.replace(/\/$/, "");
  if (!baseUrl) {
    throw new Error("R2_PUBLIC_BASE_URL is required for public product uploads.");
  }

  return {
    key: params.key,
    bucket,
    url: `${baseUrl}/${params.key}`
  };
}

export async function getPrivateSignedUrl(key: string, expiresIn = 300) {
  if (!hasR2Config()) {
    return `https://example.invalid/mock-private/${encodeURIComponent(key)}`;
  }

  return getSignedUrl(
    getR2Client(),
    new GetObjectCommand({
      Bucket: process.env.R2_PRIVATE_BUCKET ?? "itshop-private",
      Key: key
    }),
    { expiresIn }
  );
}

export async function createPrivateUploadUrl(params: {
  key: string;
  contentType: string;
  expiresIn?: number;
}) {
  if (!hasR2Config()) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Cloudflare R2 is required for production identity uploads");
    }
    return { uploadUrl: null, key: params.key, mock: true };
  }

  const uploadUrl = await getSignedUrl(
    getR2Client(),
    new PutObjectCommand({
      Bucket: process.env.R2_PRIVATE_BUCKET ?? "itshop-private",
      Key: params.key,
      ContentType: params.contentType
    }),
    { expiresIn: params.expiresIn ?? 300 }
  );

  return { uploadUrl, key: params.key, mock: false };
}

function encodedCopySource(bucket: string, key: string) {
  return `${bucket}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

export async function finalizePrivateIdentityUpload(params: {
  sourceKey: string;
  verificationId: string;
  fileName: string;
  mimeType: string;
  maximumBytes: number;
}) {
  const expectedPrefix = `identity-staging/${params.verificationId}/`;
  if (!params.sourceKey.startsWith(expectedPrefix)) {
    throw new Error("Identity upload key does not belong to this verification session");
  }

  const destinationKey = `documents/identity/${params.verificationId}/${params.sourceKey.slice(expectedPrefix.length)}`;
  if (!hasR2Config()) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Cloudflare R2 is required for production identity uploads");
    }
    return { key: destinationKey, sizeBytes: 0, mimeType: params.mimeType, mock: true };
  }

  const bucket = process.env.R2_PRIVATE_BUCKET ?? "itshop-private";
  const head = await getR2Client().send(new HeadObjectCommand({ Bucket: bucket, Key: params.sourceKey }));
  const sizeBytes = Number(head.ContentLength ?? 0);
  const actualType = head.ContentType ?? params.mimeType;
  if (sizeBytes <= 0 || sizeBytes > params.maximumBytes) {
    await getR2Client().send(new DeleteObjectCommand({ Bucket: bucket, Key: params.sourceKey }));
    throw new Error("Identity document is missing or exceeds the 8MB limit");
  }
  if (actualType !== params.mimeType) {
    await getR2Client().send(new DeleteObjectCommand({ Bucket: bucket, Key: params.sourceKey }));
    throw new Error("Identity document type does not match the signed upload");
  }

  await getR2Client().send(
    new CopyObjectCommand({
      Bucket: bucket,
      Key: destinationKey,
      CopySource: encodedCopySource(bucket, params.sourceKey),
      ContentType: actualType,
      MetadataDirective: "REPLACE"
    })
  );
  await getR2Client().send(new DeleteObjectCommand({ Bucket: bucket, Key: params.sourceKey }));

  return { key: destinationKey, sizeBytes, mimeType: actualType, mock: false };
}
