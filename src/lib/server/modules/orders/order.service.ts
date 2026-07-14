import { getProductBySlug } from "@/lib/catalog";
import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { notFound } from "@/lib/server/errors";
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

  if (!hasDatabaseUrl()) {
    const order = {
      id: `local_${reference}`,
      reference,
      customerId: `local_customer_${Date.now()}`,
      status: input.paymentMethod === "PAYSTACK" ? "PAYMENT_PENDING" : "UNDER_REVIEW",
      paymentStatus: input.paymentMethod === "PAYSTACK" ? "PENDING" : "MANUAL_REVIEW",
      trackingUrl,
      total,
      subtotal,
      discount,
      deliveryFeeEstimate,
      rentalDays,
      customer: {
        name: input.name,
        email: input.email,
        phone: input.phone
      },
      items: pricedItems
    };
    await sendOrderConfirmation({ to: input.email, name: input.name, reference, total, trackingUrl });
    await sendAdminOrderAlert({ reference, customerName: input.name, total });
    return order;
  }

  const prisma = getPrisma();
  const order = await prisma.$transaction(async (tx) => {
    const customer = await tx.customer.create({
      data: {
        customerType: input.customerType,
        name: input.name,
        companyName: input.companyName,
        contactName: input.contactName,
        phone: input.phone,
        email: input.email,
        address: input.deliveryAddress,
        city: input.city,
        state: input.state
      }
    });

    const dbOrder = await tx.rentalOrder.create({
      data: {
        reference,
        trackingToken,
        customerId: customer.id,
        status: input.paymentMethod === "PAYSTACK" ? "PAYMENT_PENDING" : "UNDER_REVIEW",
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
          create: {
            key: "order-submitted",
            title: "Rental request received",
            body: "Your rental request has been received. ITShop will review payment, documents, stock, and delivery details."
          }
        }
      }
    });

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

  await sendOrderConfirmation({ to: input.email, name: input.name, reference, total, trackingUrl });
  await sendAdminOrderAlert({ reference, customerName: input.name, total });

  return { ...order, trackingUrl };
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
      timelineEvents: { orderBy: { occurredAt: "asc" } }
    }
  });

  if (!order) throw notFound("Order not found");
  return order;
}

export async function updateAdminOrder(id: string, payload: unknown) {
  const input = updateOrderSchema.parse(payload);
  if (!hasDatabaseUrl()) {
    return { id, ...input };
  }

  const prisma = getPrisma();
  const previous = await prisma.rentalOrder.findUnique({ where: { id }, select: { status: true } });
  const order = await prisma.rentalOrder.update({
    where: { id },
    data: input
  });

  if (input.status && previous?.status !== input.status) {
    await notifyCustomerOrderStatus(id, input.status);
  }

  return order;
}
