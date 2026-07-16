import { getProductBySlug } from "@/lib/catalog";
import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { AppError, conflict, notFound } from "@/lib/server/errors";
import { MAX_IDENTITY_FILE_SIZE } from "@/lib/server/modules/identity/identity-document.service";
import { getUsableIdentityVerification } from "@/lib/server/modules/identity/identity.service";
import { sendAdminPushNotification } from "@/lib/server/modules/notifications/admin-push.service";
import {
  sendAdminOrderAlert,
  sendOrderConfirmation
} from "@/lib/server/modules/notifications/resend.service";
import { createOrderSchema, updateOrderSchema } from "@/lib/server/modules/orders/order.validation";
import { calculateRentalCartPrice } from "@/lib/server/modules/pricing/pricing.service";
import {
  createTrackingToken,
  getTrackingUrl,
  sendCustomerTrackingUpdate
} from "@/lib/server/modules/orders/tracking.service";
import { finalizePrivateIdentityUpload, getPrivateSignedUrl } from "@/lib/server/modules/storage/r2.service";

function makeReference() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `REN-${date}-${suffix}`;
}

const orderStatusCustomerMessages: Partial<Record<string, { title: string; message: string; eventTitle: string }>> = {
  DOCUMENTS_REQUIRED: {
    title: "Document required",
    message: "we need a valid identity document or additional information before your rental can continue.",
    eventTitle: "Document required"
  },
  APPROVED: {
    title: "Rental request approved",
    message: "your rental request has been approved and is moving to fulfilment review.",
    eventTitle: "Order approved"
  },
  READY_FOR_DELIVERY: {
    title: "Device ready for delivery",
    message: "your rental device has been prepared and is ready for delivery scheduling.",
    eventTitle: "Ready for delivery"
  },
  OUT_FOR_DELIVERY: {
    title: "Product is coming",
    message: "your rental device is out for delivery.",
    eventTitle: "Out for delivery"
  },
  ACTIVE_RENTAL: {
    title: "Rental is now active",
    message: "your device has been delivered and your rental period is now active.",
    eventTitle: "Rental active"
  },
  RETURN_DUE: {
    title: "Return is due",
    message: "your rental return date is due. Please prepare the device and accessories for return.",
    eventTitle: "Return due"
  },
  CLOSED: {
    title: "Rental closed",
    message: "your rental has been closed after review. Thank you for renting with ITShop.",
    eventTitle: "Rental closed"
  },
  CANCELLED: {
    title: "Rental cancelled",
    message: "your rental request has been cancelled. Contact ITShop if you need another request reviewed.",
    eventTitle: "Rental cancelled"
  },
  REJECTED: {
    title: "Rental request not approved",
    message: "your rental request could not be approved at this time. Contact ITShop if you need clarification.",
    eventTitle: "Rental request rejected"
  }
};

async function notifyCustomerOrderStatus(orderId: string, status: string) {
  const message = orderStatusCustomerMessages[status];
  if (!message || !hasDatabaseUrl()) return;

  const key = `order-status-${status.toLowerCase()}`;

  await sendCustomerTrackingUpdate({
    orderId,
    key,
    title: message.title,
    eventTitle: message.eventTitle,
    message: message.message,
    skipIfAlreadySent: true
  });
}

export async function createGuestOrder(payload: unknown) {
  const input = createOrderSchema.parse(payload);
  if (!hasDatabaseUrl()) {
    throw new AppError("Checkout requires the configured database", 503, "DATABASE_REQUIRED");
  }
  const identity = await getUsableIdentityVerification(input.identityToken);
  const isIndividual = input.customerType === "INDIVIDUAL";
  if (isIndividual !== (identity.method === "NIN_LOOKUP")) {
    throw conflict("Identity verification does not match the selected customer type");
  }

  const customerName = isIndividual
    ? [identity.submittedFirstName, identity.submittedMiddleName, identity.submittedLastName].filter(Boolean).join(" ")
    : [identity.submittedFirstName, identity.submittedLastName].filter(Boolean).join(" ");
  if (!customerName) throw conflict("Identity verification is missing the customer name");
  if (!isIndividual && identity.organisationName !== input.companyName) {
    throw conflict("Organisation details changed after verification. Verify the documents again.");
  }

  const quote = await calculateRentalCartPrice({
    items: input.items,
    startDate: input.rentalStartDate,
    returnDate: input.returnDate
  });
  const pricedItems = quote.items.map((price) => ({ ...price, price }));
  const { rentalDays, subtotal, discount, deliveryFeeEstimate, total } = quote;
  const reference = makeReference();
  const trackingToken = createTrackingToken();
  const trackingUrl = getTrackingUrl(reference, trackingToken);

  const finalizedDocuments = await Promise.all(
    input.identityDocuments.map(async (document) => {
      const finalized = await finalizePrivateIdentityUpload({
        sourceKey: document.key,
        verificationId: identity.id,
        fileName: document.fileName,
        mimeType: document.mimeType,
        maximumBytes: MAX_IDENTITY_FILE_SIZE
      });
      return {
        ...document,
        key: finalized.key,
        sizeBytes: finalized.mock ? document.sizeBytes : finalized.sizeBytes,
        mimeType: finalized.mimeType
      };
    })
  );

  const prisma = getPrisma();
  const order = await prisma.$transaction(async (tx) => {
    const customer = await tx.customer.create({
      data: {
        customerType: input.customerType,
        name: customerName,
        companyName: isIndividual ? null : identity.organisationName,
        contactName: isIndividual ? null : customerName,
        phone: input.phone,
        email: input.email,
        address: input.deliveryAddress,
        city: input.city,
        state: input.state,
        dateOfBirth: isIndividual ? identity.dateOfBirth : null
      }
    });

    const dbOrder = await tx.rentalOrder.create({
      data: {
        reference,
        trackingToken,
        customerId: customer.id,
        status: "UNDER_REVIEW",
        paymentStatus: input.paymentMethod === "PAYSTACK" ? "PENDING" : "MANUAL_REVIEW",
        rentalStartDate: input.rentalStartDate,
        returnDate: input.returnDate,
        rentalDays,
        deliveryAddress: input.deliveryAddress,
        city: input.city,
        state: input.state,
        purpose: input.purpose,
        subtotal,
        discount,
        deliveryFeeEstimate,
        total,
        agreementAccepted: input.agreementAccepted,
        adminNotes: input.notes,
        delivery: {
          create: {
            address: input.deliveryAddress,
            city: input.city,
            state: input.state
          }
        },
        returnRecord: {
          create: {
            dueDate: input.returnDate
          }
        },
        timelineEvents: {
          create: [
            {
              key: "identity-submitted",
              title: identity.status === "VERIFIED" ? "NIN record verified" : "Identity submitted for manual review",
              body: identity.status === "VERIFIED"
                ? "Your NIN name and date of birth matched. ITShop will also review the uploaded document."
                : "Automated verification was unavailable or not required. ITShop will review the uploaded documents."
            },
            {
              key: "order-submitted",
              title: "Rental request received",
              body: "Your rental request has been received. Payment starts immediately while identity documents, stock, and delivery details remain under review."
            }
          ]
        }
      }
    });

    const claimed = await tx.identityVerification.updateMany({
      where: {
        id: identity.id,
        orderId: null,
        expiresAt: { gt: new Date() },
        status: { in: ["VERIFIED", "MANUAL_REVIEW"] }
      },
      data: { orderId: dbOrder.id }
    });
    if (claimed.count !== 1) throw conflict("Identity verification session has already been used");

    for (const document of finalizedDocuments) {
      await tx.customerDocument.create({
        data: {
          customerId: customer.id,
          orderId: dbOrder.id,
          identityVerificationId: identity.id,
          documentType: document.documentType.replace(/_/g, " "),
          fileKey: document.key,
          fileName: document.fileName,
          mimeType: document.mimeType,
          sizeBytes: document.sizeBytes
        }
      });
    }

    for (const item of pricedItems) {
      const variant = await tx.productVariant.findUnique({
        where: { slug: item.productSlug }
      });

      if (!variant) {
        throw notFound(`Variant ${item.productSlug} not found`);
      }

      await tx.rentalOrderItem.create({
        data: {
          orderId: dbOrder.id,
          variantId: variant.id,
          quantity: item.quantity,
          dailyRate: item.price.dailyRate,
          rentalDays,
          subtotal: item.price.subtotal
        }
      });
    }

    if (input.paymentMethod === "BANK_TRANSFER") {
      await tx.payment.create({
        data: {
          orderId: dbOrder.id,
          provider: "BANK_TRANSFER",
          method: "BANK_TRANSFER",
          amount: total,
          status: "MANUAL_REVIEW",
          reference: `BT-${reference}`
        }
      });
    }

    return dbOrder;
  });

  // Notification delivery must not make a successfully committed order look
  // failed to the customer. Resend idempotency handles later retries.
  await Promise.allSettled([
    sendOrderConfirmation({ to: input.email, name: customerName, reference, total, trackingUrl }),
    sendAdminOrderAlert({ reference, customerName, total }),
    sendAdminPushNotification({
      title: "New rental order",
      body: `${reference} has been submitted and is ready for admin review.`,
      url: `/admin/orders/${order.id}`,
      tag: `order-${order.id}`
    })
  ]);

  return { ...order, checkoutToken: trackingToken, trackingUrl };
}

export async function listAdminOrders() {
  if (!hasDatabaseUrl()) return [];
  return getPrisma().rentalOrder.findMany({
    include: { customer: true, items: true, payments: true, documents: true },
    orderBy: { createdAt: "desc" },
    take: 100
  });
}

export async function getAdminOrder(id: string) {
  if (!hasDatabaseUrl()) {
    const product = getProductBySlug("dell-latitude-core-i5-8gb-256gb");
    return {
      id,
      reference: "REN-LOCAL-DEMO",
      status: "SUBMITTED",
      paymentStatus: "PENDING",
      total: product?.dailyRate ?? 5000
    };
  }

  const order = await getPrisma().rentalOrder.findUnique({
    where: { id },
    include: {
      customer: true,
      items: { include: { variant: { include: { product: true } } } },
      payments: true,
      documents: true,
      delivery: true,
      returnRecord: true,
      identityVerification: { include: { reviewedByAdmin: true } },
      timelineEvents: { orderBy: { occurredAt: "asc" } }
    }
  });

  if (!order) throw notFound("Order not found");
  return {
    ...order,
    documents: await Promise.all(
      order.documents.map(async (document) => ({
        ...document,
        signedUrl: await getPrivateSignedUrl(document.fileKey)
      }))
    )
  };
}

export async function updateAdminOrder(id: string, payload: unknown) {
  const input = updateOrderSchema.parse(payload);
  if (!hasDatabaseUrl()) {
    return { id, ...input };
  }

  const prisma = getPrisma();
  const previous = await prisma.rentalOrder.findUnique({
    where: { id },
    include: { identityVerification: { select: { status: true } } }
  });
  const fulfilmentStatuses = ["APPROVED", "DEPOSIT_PENDING", "READY_FOR_DELIVERY", "OUT_FOR_DELIVERY", "ACTIVE_RENTAL"];
  if (
    input.status &&
    fulfilmentStatuses.includes(input.status) &&
    previous?.identityVerification?.status !== "ADMIN_APPROVED"
  ) {
    throw conflict("Approve identity documents before moving this order to fulfilment");
  }
  const order = await prisma.rentalOrder.update({
    where: { id },
    data: input
  });

  if (input.status && previous?.status !== input.status) {
    await notifyCustomerOrderStatus(id, input.status);
  }

  return order;
}
