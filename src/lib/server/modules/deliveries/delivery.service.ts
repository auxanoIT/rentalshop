import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { conflict } from "@/lib/server/errors";
import { sendCustomerTrackingUpdate } from "@/lib/server/modules/orders/tracking.service";

export const deliveryStatuses = ["NOT_READY", "SCHEDULED", "OUT_FOR_DELIVERY", "DELIVERED", "FAILED"] as const;

const deliveryUpdateSchema = z.object({
  status: z.enum(deliveryStatuses),
  scheduledAt: z.coerce.date().optional(),
  deliveredAt: z.coerce.date().optional(),
  notes: z.string().optional()
});

export async function listDeliveries() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().delivery.findMany({
    include: { order: { include: { customer: true } } },
    orderBy: { updatedAt: "desc" },
    take: 100
  });
}

export async function updateDelivery(id: string, payload: unknown) {
  const input = deliveryUpdateSchema.parse(payload);
  const prisma = getPrisma();
  if (["SCHEDULED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(input.status)) {
    const current = await prisma.delivery.findUnique({
      where: { id },
      include: { order: { include: { identityVerification: true } } }
    });
    if (current?.order.identityVerification?.status !== "ADMIN_APPROVED" || current.order.paymentStatus !== "PAID") {
      throw conflict("Identity approval and confirmed payment are required before delivery");
    }
  }

  const delivery = await prisma.$transaction(async (tx) => {
    const updated = await tx.delivery.update({
      where: { id },
      data: input,
      include: { order: { include: { customer: true } } }
    });

    if (input.status === "OUT_FOR_DELIVERY") {
      await tx.rentalOrder.update({
        where: { id: updated.orderId },
        data: { status: "OUT_FOR_DELIVERY" }
      });
    }
    if (input.status === "DELIVERED") {
      await tx.rentalOrder.update({
        where: { id: updated.orderId },
        data: { status: "ACTIVE_RENTAL" }
      });
    }

    return updated;
  });

  const messages = {
    SCHEDULED: {
      title: "Delivery scheduled",
      message: "your rental delivery has been scheduled.",
      eventTitle: "Delivery scheduled"
    },
    OUT_FOR_DELIVERY: {
      title: "Product is coming",
      message: "your rental device is out for delivery.",
      eventTitle: "Out for delivery"
    },
    DELIVERED: {
      title: "Product delivered",
      message: "your rental device has been delivered and your rental period is now active.",
      eventTitle: "Delivered"
    },
    FAILED: {
      title: "Delivery needs attention",
      message: "delivery could not be completed. ITShop will follow up with the next step.",
      eventTitle: "Delivery failed"
    }
  } as const;
  const update = messages[delivery.status as keyof typeof messages];
  if (update) {
    await sendCustomerTrackingUpdate({
      orderId: delivery.orderId,
      key: `delivery-${delivery.status.toLowerCase()}`,
      ...update,
      skipIfAlreadySent: true
    });
  }

  return delivery;
}
