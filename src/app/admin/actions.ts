"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdminPage } from "@/lib/server/auth/page";
import { hasDatabaseUrl } from "@/lib/server/db/prisma";
import { recordAuditLog } from "@/lib/server/modules/audit/audit.service";
import {
  createAdminCategory,
  updateAdminCategory
} from "@/lib/server/modules/categories/category.service";
import { updateDelivery } from "@/lib/server/modules/deliveries/delivery.service";
import { updateAdminDocumentReview } from "@/lib/server/modules/documents/document.service";
import { reviewIdentityVerification } from "@/lib/server/modules/identity/identity-review.service";
import { updateInventoryUnit } from "@/lib/server/modules/inventory/inventory.service";
import { updateAdminOrder } from "@/lib/server/modules/orders/order.service";
import { updatePaymentStatus } from "@/lib/server/modules/payments/payment.repository";
import {
  createAdminProduct,
  updateAdminProduct
} from "@/lib/server/modules/products/product.service";
import { updateAdminPricingRules } from "@/lib/server/modules/pricing/pricing.service";
import { updateReturnRecord } from "@/lib/server/modules/returns/return.service";
import { updateBusinessSettings } from "@/lib/server/modules/settings/settings.service";
import { updateSpecialRequest } from "@/lib/server/modules/special-requests/special-request.service";
import { uploadPublicObject } from "@/lib/server/modules/storage/r2.service";

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, key: string) {
  const value = text(formData, key);
  return value.length > 0 ? value : undefined;
}

function optionalNumber(formData: FormData, key: string) {
  const value = text(formData, key);
  return value.length > 0 ? Number(value) : undefined;
}

function lineItems(formData: FormData, key: string) {
  return text(formData, key)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitPair(line: string) {
  const [first, ...rest] = line.includes("|") ? line.split("|") : line.split(":");
  return {
    first: first?.trim() ?? "",
    second: rest.join(line.includes("|") ? "|" : ":").trim()
  };
}

function galleryImagesFromForm(formData: FormData) {
  return lineItems(formData, "galleryImages")
    .map((line) => {
      const { first, second } = splitPair(line);
      return { src: first, alt: second };
    })
    .filter((image) => image.src);
}

function fileFromForm(formData: FormData, key: string) {
  const value = formData.get(key);
  return isUploadFile(value) ? value : null;
}

function filesFromForm(formData: FormData, key: string) {
  return formData.getAll(key).filter(isUploadFile);
}

function isUploadFile(value: FormDataEntryValue | null): value is File {
  return (
    typeof value === "object" &&
    value !== null &&
    "arrayBuffer" in value &&
    "name" in value &&
    "size" in value &&
    "type" in value &&
    Number((value as File).size) > 0
  );
}

const allowedProductImageTypes = new Set(["image/avif", "image/jpeg", "image/png", "image/webp"]);
const productImageMaxBytes = 5 * 1024 * 1024;

function sanitizeFilePart(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function extensionForImage(file: File) {
  const byType: Record<string, string> = {
    "image/avif": "avif",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
  };
  return byType[file.type] ?? sanitizeFilePart(file.name.split(".").pop() ?? "webp");
}

async function uploadProductImage(file: File, productSlug: string, index: number) {
  if (!allowedProductImageTypes.has(file.type)) {
    throw new Error("Product images must be WebP, JPG, PNG, or AVIF files.");
  }

  if (file.size > productImageMaxBytes) {
    throw new Error("Product images must be 5MB or smaller.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeSlug = sanitizeFilePart(productSlug) || "product";
  const safeName = sanitizeFilePart(file.name.replace(/\.[^.]+$/, "")) || "image";
  const key = `products/${safeSlug}/${Date.now()}-${index}-${safeName}.${extensionForImage(file)}`;

  return uploadPublicObject({
    key,
    body: buffer,
    contentType: file.type
  });
}

function productDetailsFromForm(formData: FormData) {
  return lineItems(formData, "productDetails")
    .map((line) => {
      const { first, second } = splitPair(line);
      return { label: first, value: second };
    })
    .filter((detail) => detail.label && detail.value);
}

function faqsFromForm(formData: FormData) {
  return lineItems(formData, "productFaqs")
    .map((line) => {
      const { first, second } = splitPair(line);
      return { question: first, answer: second };
    })
    .filter((faq) => faq.question && faq.answer);
}

function redirectIfNoDatabase(path: string) {
  if (!hasDatabaseUrl()) {
    redirect(`${path}?error=database`);
  }
}

async function productPayloadFromForm(formData: FormData) {
  const name = text(formData, "name");
  const slug = text(formData, "slug");
  const primaryUpload = fileFromForm(formData, "primaryImageFile");
  const galleryUploads = filesFromForm(formData, "galleryImageFiles");
  const uploadedPrimary = primaryUpload ? await uploadProductImage(primaryUpload, slug, 0) : null;
  const uploadedGallery = await Promise.all(
    galleryUploads.map((file, index) => uploadProductImage(file, slug, index + 1))
  );
  const galleryImages = galleryImagesFromForm(formData);
  const existingGalleryCount = galleryImages.length;
  uploadedGallery.forEach((image, index) => {
    galleryImages.push({
      src: image.url,
      alt: `${name} product image ${existingGalleryCount + index + 2}`
    });
  });

  return {
    categoryId: text(formData, "categoryId"),
    name,
    slug,
    shortDesc: optionalText(formData, "shortDesc"),
    description: optionalText(formData, "description"),
    status: text(formData, "status"),
    rentable: formData.has("rentable"),
    sellable: formData.has("sellable"),
    seoTitle: optionalText(formData, "seoTitle"),
    seoDescription: optionalText(formData, "seoDescription"),
    imageUrl: uploadedPrimary?.url ?? optionalText(formData, "imageUrl"),
    imageAlt: optionalText(formData, "imageAlt"),
    galleryImages,
    productDetails: productDetailsFromForm(formData),
    scopeOfDelivery: lineItems(formData, "scopeOfDelivery"),
    faqs: faqsFromForm(formData),
    variantName: optionalText(formData, "variantName"),
    variantSlug: optionalText(formData, "variantSlug"),
    dailyRate: Number(text(formData, "dailyRate")),
    weeklyRate: optionalNumber(formData, "weeklyRate"),
    monthlyRate: optionalNumber(formData, "monthlyRate"),
    availableQty: Number(text(formData, "availableQty")),
    specs: {
      brand: optionalText(formData, "brand"),
      model: optionalText(formData, "model"),
      processor: optionalText(formData, "processor"),
      ram: optionalText(formData, "ram"),
      storage: optionalText(formData, "storage"),
      operatingSystem: optionalText(formData, "operatingSystem"),
      screenSize: optionalText(formData, "screenSize"),
      condition: optionalText(formData, "condition")
    }
  };
}

export async function createProductAction(formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/products/new");

  const product = await createAdminProduct(await productPayloadFromForm(formData));
  await recordAuditLog(session, {
    action: "product.create",
    entityType: "Product",
    entityId: product.id,
    metadata: { name: product.name, slug: product.slug }
  });

  revalidatePath("/admin/products");
  revalidatePath("/equipment");
  redirect(`/admin/products/${product.id}?saved=1`);
}

export async function updateProductAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase(`/admin/products/${id}`);

  const product = await updateAdminProduct(id, await productPayloadFromForm(formData));
  await recordAuditLog(session, {
    action: "product.update",
    entityType: "Product",
    entityId: id,
    metadata: { name: product.name, slug: product.slug }
  });

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}`);
  revalidatePath("/equipment");
  redirect(`/admin/products/${id}?saved=1`);
}

export async function createCategoryAction(formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/categories");

  const category = await createAdminCategory({
    name: text(formData, "name"),
    slug: text(formData, "slug"),
    description: optionalText(formData, "description"),
    status: text(formData, "status"),
    seoTitle: optionalText(formData, "seoTitle"),
    seoDescription: optionalText(formData, "seoDescription")
  });

  await recordAuditLog(session, {
    action: "category.create",
    entityType: "Category",
    entityId: category.id,
    metadata: { name: category.name, slug: category.slug }
  });

  revalidatePath("/admin/categories");
  revalidatePath("/equipment");
  redirect("/admin/categories?saved=1");
}

export async function updateCategoryAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/categories");

  const category = await updateAdminCategory(id, {
    name: text(formData, "name"),
    slug: text(formData, "slug"),
    description: optionalText(formData, "description"),
    status: text(formData, "status"),
    seoTitle: optionalText(formData, "seoTitle"),
    seoDescription: optionalText(formData, "seoDescription")
  });

  await recordAuditLog(session, {
    action: "category.update",
    entityType: "Category",
    entityId: id,
    metadata: { name: category.name, slug: category.slug }
  });

  revalidatePath("/admin/categories");
  revalidatePath("/equipment");
  redirect("/admin/categories?saved=1");
}

export async function updatePricingRulesAction(formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/pricing-rules");

  const rule = await updateAdminPricingRules({
    name: optionalText(formData, "name") ?? "Default rental pricing",
    minDaysSingleUnit: text(formData, "minDaysSingleUnit"),
    bulkThreshold: text(formData, "bulkThreshold"),
    minDaysBulk: text(formData, "minDaysBulk"),
    maxStandardDays: text(formData, "maxStandardDays"),
    bulkDiscountPercent: text(formData, "bulkDiscountPercent"),
    deliveryFeeDefault: text(formData, "deliveryFeeDefault")
  });

  await recordAuditLog(session, {
    action: "pricing.update",
    entityType: "PricingRule",
    entityId: rule.id,
    metadata: { name: rule.name }
  });

  revalidatePath("/admin/pricing-rules");
  revalidatePath("/equipment");
  redirect("/admin/pricing-rules?saved=1");
}

export async function updateSettingsAction(formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/settings");

  const settings = await updateBusinessSettings({
    contact: {
      email: text(formData, "email"),
      phone: optionalText(formData, "phone"),
      market: optionalText(formData, "market") ?? "Nigeria"
    },
    bankTransfer: {
      details: optionalText(formData, "bank")
    },
    emailTemplates: {
      notes: optionalText(formData, "emailTemplates")
    }
  });

  await recordAuditLog(session, {
    action: "settings.update",
    entityType: "BusinessSetting",
    metadata: { contactEmail: settings.contact.email }
  });

  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}

export async function updateOrderAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase(`/admin/orders/${id}`);

  const order = await updateAdminOrder(id, {
    status: text(formData, "status"),
    paymentStatus: text(formData, "paymentStatus"),
    adminNotes: optionalText(formData, "adminNotes")
  });

  await recordAuditLog(session, {
    action: "order.update",
    entityType: "RentalOrder",
    entityId: id,
    metadata: { reference: "reference" in order ? order.reference : id }
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
  redirect(`/admin/orders/${id}?saved=1`);
}

export async function reviewIdentityAction(orderId: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase(`/admin/orders/${orderId}`);

  const order = await reviewIdentityVerification({
    orderId,
    adminId: session.adminId,
    payload: {
      action: text(formData, "identityAction"),
      adminNote: optionalText(formData, "identityAdminNote")
    }
  });

  await recordAuditLog(session, {
    action: `identity.${text(formData, "identityAction").toLowerCase()}`,
    entityType: "IdentityVerification",
    entityId: orderId,
    metadata: { reference: order.reference }
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath("/admin/documents");
  redirect(`/admin/orders/${orderId}?identitySaved=1`);
}

export async function updateInventoryAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/inventory");

  const unit = await updateInventoryUnit(id, {
    status: text(formData, "status"),
    condition: optionalText(formData, "condition"),
    notes: optionalText(formData, "notes")
  });

  await recordAuditLog(session, {
    action: "inventory.update",
    entityType: "InventoryUnit",
    entityId: id,
    metadata: { serialNo: unit.serialNo, status: unit.status }
  });

  revalidatePath("/admin/inventory");
  redirect("/admin/inventory?saved=1");
}

export async function updateDocumentAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/documents");

  const document = await updateAdminDocumentReview(id, {
    reviewStatus: text(formData, "reviewStatus"),
    adminNote: optionalText(formData, "adminNote")
  });

  await recordAuditLog(session, {
    action: "document.review",
    entityType: "CustomerDocument",
    entityId: id,
    metadata: { fileName: document.fileName, reviewStatus: document.reviewStatus }
  });

  revalidatePath("/admin/documents");
  redirect("/admin/documents?saved=1");
}

export async function updatePaymentAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/payments");

  const payment = await updatePaymentStatus(id, {
    status: text(formData, "status")
  });

  await recordAuditLog(session, {
    action: "payment.update",
    entityType: "Payment",
    entityId: id,
    metadata: { reference: payment.reference, status: payment.status }
  });

  revalidatePath("/admin/payments");
  revalidatePath("/admin/orders");
  redirect("/admin/payments?saved=1");
}

export async function updateDeliveryAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/deliveries");

  const delivery = await updateDelivery(id, {
    status: text(formData, "status"),
    scheduledAt: optionalText(formData, "scheduledAt"),
    deliveredAt: optionalText(formData, "deliveredAt"),
    notes: optionalText(formData, "notes")
  });

  await recordAuditLog(session, {
    action: "delivery.update",
    entityType: "Delivery",
    entityId: id,
    metadata: { orderReference: delivery.order.reference, status: delivery.status }
  });

  revalidatePath("/admin/deliveries");
  revalidatePath("/admin/orders");
  redirect("/admin/deliveries?saved=1");
}

export async function updateReturnAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/returns");

  const returnRecord = await updateReturnRecord(id, {
    status: text(formData, "status"),
    receivedAt: optionalText(formData, "receivedAt"),
    inspectionNotes: optionalText(formData, "inspectionNotes"),
    damageFee: optionalNumber(formData, "damageFee")
  });

  await recordAuditLog(session, {
    action: "return.update",
    entityType: "ReturnRecord",
    entityId: id,
    metadata: { orderReference: returnRecord.order.reference, status: returnRecord.status }
  });

  revalidatePath("/admin/returns");
  revalidatePath("/admin/orders");
  redirect("/admin/returns?saved=1");
}

export async function updateSpecialRequestAction(id: string, formData: FormData) {
  const session = await requireAdminPage();
  redirectIfNoDatabase("/admin/special-requests");

  const request = await updateSpecialRequest(id, {
    status: text(formData, "status"),
    adminNotes: optionalText(formData, "adminNotes")
  });

  await recordAuditLog(session, {
    action: "special-request.update",
    entityType: "SpecialRequest",
    entityId: id,
    metadata: { email: request.email, status: request.status }
  });

  revalidatePath("/admin/special-requests");
  redirect("/admin/special-requests?saved=1");
}
