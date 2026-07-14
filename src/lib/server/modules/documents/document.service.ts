import { z } from "zod";

import { badRequest } from "@/lib/server/errors";
import {
  createDocumentRecord,
  findDocumentById,
  listDocuments,
  updateDocumentReview
} from "@/lib/server/modules/documents/document.repository";
import {
  addOrderTimelineEvent,
  sendCustomerTrackingUpdate
} from "@/lib/server/modules/orders/tracking.service";
import { getPrivateSignedUrl, uploadPrivateObject } from "@/lib/server/modules/storage/r2.service";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
export const documentReviewStatuses = [
  "PENDING",
  "VALID",
  "INVALID",
  "NEEDS_RESUBMISSION",
  "SENT_BY_EMAIL"
] as const;

const uploadFieldsSchema = z.object({
  customerId: z.string().min(1),
  orderId: z.string().optional(),
  documentType: z.string().min(2)
});

export async function uploadCustomerDocument(formData: FormData) {
  const fields = uploadFieldsSchema.parse({
    customerId: formData.get("customerId"),
    orderId: formData.get("orderId") || undefined,
    documentType: formData.get("documentType")
  });
  const file = formData.get("file");

  if (!(file instanceof File)) {
    throw badRequest("Document file is required");
  }

  if (!allowedTypes.includes(file.type)) {
    throw badRequest("Only PDF, JPG, PNG, and WEBP files are allowed");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw badRequest("Maximum file size is 8MB");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const key = `documents/${fields.customerId}/${Date.now()}-${safeName}`;
  await uploadPrivateObject({ key, body: buffer, contentType: file.type });

  const document = await createDocumentRecord({
    ...fields,
    fileKey: key,
    fileName: safeName,
    mimeType: file.type,
    sizeBytes: file.size
  });

  if (fields.orderId) {
    await addOrderTimelineEvent({
      orderId: fields.orderId,
      key: "document-uploaded",
      title: "Document received",
      body: "Your identity document has been received and is waiting for admin review."
    });
  }

  return document;
}

const documentReviewSchema = z.object({
  reviewStatus: z.enum(documentReviewStatuses),
  adminNote: z.string().optional()
});

export async function updateAdminDocumentReview(id: string, payload: unknown) {
  const document = await updateDocumentReview(id, documentReviewSchema.parse(payload));

  if (document.orderId) {
    const messages = {
      VALID: {
        title: "Identity approved",
        message: "your identity document has been approved by ITShop.",
        eventTitle: "Identity approved"
      },
      INVALID: {
        title: "Identity document not approved",
        message: "your identity document could not be approved. ITShop may request another document.",
        eventTitle: "Document not approved"
      },
      NEEDS_RESUBMISSION: {
        title: "Identity document needs resubmission",
        message: "please resubmit your identity document so ITShop can continue reviewing your rental.",
        eventTitle: "Document resubmission needed"
      },
      SENT_BY_EMAIL: {
        title: "Document received by email",
        message: "ITShop has marked your identity document as received by email.",
        eventTitle: "Document received by email"
      }
    } as const;
    const update = messages[document.reviewStatus as keyof typeof messages];
    if (update) {
      await sendCustomerTrackingUpdate({
        orderId: document.orderId,
        key: `document-${document.reviewStatus.toLowerCase()}`,
        ...update,
        skipIfAlreadySent: true
      });
    }
  }

  return document;
}

export async function listAdminDocuments() {
  const documents = await listDocuments();
  return Promise.all(
    documents.map(async (document) => ({
      ...document,
      signedUrl: await getPrivateSignedUrl(document.fileKey)
    }))
  );
}

export async function getAdminDocumentFileUrl(id: string) {
  const document = await findDocumentById(id);
  if (!document) return null;

  return getPrivateSignedUrl(document.fileKey);
}
