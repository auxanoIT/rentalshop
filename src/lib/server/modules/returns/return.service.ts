import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendCustomerTrackingUpdate } from "@/lib/server/modules/orders/tracking.service";

export const returnStatuses = [
  "NOT_DUE",
  "DUE",
  "PICKUP_SCHEDULED",
  "RECEIVED",
  "UNDER_INSPECTION",
  "CLEARED",
  "DAMAGED",
  "LOST"
] as const;

const returnUpdateSchema = z.object({
  status: z.enum(returnStatuses),
  receivedAt: z.coerce.date().optional(),
  inspectionNotes: z.string().optional(),
  damageFee: z.coerce.number().nonnegative().optional()
});

export async function listReturns() {
  if (!hasDatabaseUrl()) return [];

  return getPrisma().returnRecord.findMany({
    include: { order: { include: { customer: true } } },
    orderBy: { dueDate: "asc" },
    take: 100
  });
}

export async function updateReturnRecord(id: string, payload: unknown) {
  const input = returnUpdateSchema.parse(payload);
  const prisma = getPrisma();

  const returnRecord = await prisma.$transaction(async (tx) => {
    const updated = await tx.returnRecord.update({
      where: { id },
      data: input,
      include: { order: { include: { customer: true } } }
    });

    if (input.status === "DUE") {
      await tx.rentalOrder.update({
        where: { id: updated.orderId },
        data: { status: "RETURN_DUE" }
      });
    }
    if (input.status === "RECEIVED" || input.status === "UNDER_INSPECTION") {
      await tx.rentalOrder.update({
        where: { id: updated.orderId },
        data: { status: "RETURNED_PENDING_INSPECTION" }
      });
    }
    if (input.status === "CLEARED") {
      await tx.rentalOrder.update({
        where: { id: updated.orderId },
        data: { status: "CLOSED" }
      });
    }

    return updated;
  });

  const messages = {
    DUE: {
      title: "Return is due",
      message: "your rental return date is due. Please prepare the device and accessories for return.",
      eventTitle: "Return due"
    },
    PICKUP_SCHEDULED: {
      title: "Return pickup scheduled",
      message: "ITShop has scheduled return handling for your rental device.",
      eventTitle: "Return pickup scheduled"
    },
    RECEIVED: {
      title: "Return received",
      message: "your rented device has been received and is waiting for inspection.",
      eventTitle: "Return received"
    },
    UNDER_INSPECTION: {
      title: "Return under inspection",
      message: "your returned device is being inspected before closure.",
      eventTitle: "Under inspection"
    },
    CLEARED: {
      title: "Rental cleared",
      message: "your return has been cleared and the rental is closed.",
      eventTitle: "Rental cleared"
    },
    DAMAGED: {
      title: "Return inspection update",
      message: "damage was recorded during return inspection. ITShop will follow up with final notes.",
      eventTitle: "Damage recorded"
    },
    LOST: {
      title: "Return inspection update",
      message: "the rented device has been marked as lost. ITShop will follow up with final notes.",
      eventTitle: "Device marked lost"
    }
  } as const;
  const update = messages[returnRecord.status as keyof typeof messages];
  if (update) {
    await sendCustomerTrackingUpdate({
      orderId: returnRecord.orderId,
      key: `return-${returnRecord.status.toLowerCase()}`,
      ...update,
      skipIfAlreadySent: true
    });
  }

  return returnRecord;
}
