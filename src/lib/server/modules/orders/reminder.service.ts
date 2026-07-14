import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendAdminRentalReminder } from "@/lib/server/modules/notifications/resend.service";
import {
  hasNotificationLog,
  recordNotificationLog,
  sendCustomerTrackingUpdate
} from "@/lib/server/modules/orders/tracking.service";
import { getSiteUrl } from "@/lib/utils";

function startOfUtcDay(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-NG", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(value);
}

function reminderForDaysUntil(daysUntil: number) {
  if (daysUntil === 3) {
    return {
      key: "return-reminder-3-days",
      title: "Rental return is in 3 days",
      label: "Return due in 3 days",
      message: "your rental return date is in 3 days. Please confirm the device and accessories are ready for return."
    };
  }

  if (daysUntil === 1) {
    return {
      key: "return-reminder-1-day",
      title: "Rental return is tomorrow",
      label: "Return due tomorrow",
      message: "your rental return date is tomorrow. Please prepare the device and accessories for return."
    };
  }

  if (daysUntil === 0) {
    return {
      key: "return-reminder-due-today",
      title: "Rental return is due today",
      label: "Return due today",
      message: "your rental return date is today. Please prepare the device and accessories for return."
    };
  }

  if (daysUntil < 0) {
    return {
      key: `return-reminder-overdue-${Math.abs(daysUntil)}-days`,
      title: "Rental return is overdue",
      label: `${Math.abs(daysUntil)} day${Math.abs(daysUntil) === 1 ? "" : "s"} overdue`,
      message: `your rental return is ${Math.abs(daysUntil)} day${Math.abs(daysUntil) === 1 ? "" : "s"} overdue. Please contact ITShop to resolve the return.`
    };
  }

  return null;
}

export async function runRentalReturnReminderJob(now = new Date()) {
  if (!hasDatabaseUrl()) {
    return { checked: 0, sent: 0, skipped: 0, reason: "database_not_configured" };
  }

  const prisma = getPrisma();
  const today = startOfUtcDay(now);
  const fourDays = addDays(today, 4);

  const orders = await prisma.rentalOrder.findMany({
    where: {
      status: { in: ["ACTIVE_RENTAL", "RETURN_DUE"] },
      returnDate: { lt: fourDays },
      returnRecord: {
        is: {
          status: { notIn: ["RECEIVED", "UNDER_INSPECTION", "CLEARED", "DAMAGED", "LOST"] }
        }
      }
    },
    include: { customer: true, returnRecord: true }
  });

  let sent = 0;
  let skipped = 0;

  for (const order of orders) {
    const dueDay = startOfUtcDay(order.returnDate);
    const daysUntil = Math.round((dueDay.getTime() - today.getTime()) / 86_400_000);
    if (![3, 1, 0].includes(daysUntil) && !(daysUntil < 0)) {
      skipped += 1;
      continue;
    }

    const reminder = reminderForDaysUntil(daysUntil);
    if (!reminder) {
      skipped += 1;
      continue;
    }

    if (
      await hasNotificationLog({
        orderId: order.id,
        key: reminder.key,
        recipient: order.customer.email
      })
    ) {
      skipped += 1;
      continue;
    }

    await sendCustomerTrackingUpdate({
      orderId: order.id,
      key: reminder.key,
      title: reminder.title,
      eventTitle: reminder.label,
      message: `${reminder.message} Return date: ${formatDate(order.returnDate)}.`,
      skipIfAlreadySent: true
    });

    const adminEmail = process.env.ADMIN_ALERT_EMAIL;
    if (adminEmail) {
      try {
        const adminResult = await sendAdminRentalReminder({
          reference: order.reference,
          customerName: order.customer.name,
          customerEmail: order.customer.email,
          returnDate: formatDate(order.returnDate),
          reminderLabel: reminder.label,
          adminUrl: `${getSiteUrl()}/admin/orders/${order.id}`,
          idempotencyKey: `admin-${reminder.key}-${order.reference}`
        });

        await recordNotificationLog({
          orderId: order.id,
          key: `admin-${reminder.key}`,
          recipient: adminEmail,
          status: "skipped" in adminResult ? "SKIPPED" : "SENT",
          messageId:
            "data" in adminResult &&
            adminResult.data &&
            typeof adminResult.data === "object" &&
            "id" in adminResult.data
              ? String(adminResult.data.id)
              : undefined
        });
      } catch (error) {
        await recordNotificationLog({
          orderId: order.id,
          key: `admin-${reminder.key}`,
          recipient: adminEmail,
          status: "FAILED",
          errorMessage: error instanceof Error ? error.message : "Unable to send admin reminder"
        });
      }
    }

    if (daysUntil <= 0 && order.status !== "RETURN_DUE") {
      await prisma.rentalOrder.update({
        where: { id: order.id },
        data: { status: "RETURN_DUE" }
      });
      await prisma.returnRecord.update({
        where: { orderId: order.id },
        data: { status: "DUE" }
      });
    }

    sent += 1;
  }

  return { checked: orders.length, sent, skipped };
}
