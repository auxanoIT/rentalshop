import { Resend } from "resend";

import LeadMagnetEmail from "@/emails/lead-magnet";
import OrderConfirmationEmail from "@/emails/order-confirmation";
import OrderStatusUpdateEmail from "@/emails/order-status-update";
import { formatNaira } from "@/lib/utils";

let resend: Resend | null = null;

function getResend() {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

export async function sendOrderConfirmation(params: {
  to: string;
  name: string;
  reference: string;
  total: number;
  trackingUrl?: string;
}) {
  const client = getResend();
  if (!client) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "ITShop Rentals <onboarding@resend.dev>",
      to: params.to,
      subject: `Rental request received: ${params.reference}`,
      react: OrderConfirmationEmail(params)
    },
    {
      headers: {
        "Idempotency-Key": `order-confirmation-${params.reference}`
      }
    }
  );
}

export async function sendOrderStatusUpdate(params: {
  to: string;
  name: string;
  reference: string;
  title: string;
  message: string;
  trackingUrl: string;
  idempotencyKey: string;
}) {
  const client = getResend();
  if (!client) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "ITShop Rentals <onboarding@resend.dev>",
      to: params.to,
      subject: `${params.title}: ${params.reference}`,
      react: OrderStatusUpdateEmail(params)
    },
    {
      headers: {
        "Idempotency-Key": params.idempotencyKey
      }
    }
  );
}

export async function sendAdminOrderAlert(params: {
  reference: string;
  customerName: string;
  total: number;
}) {
  const client = getResend();
  const adminEmail = process.env.ADMIN_ALERT_EMAIL;
  if (!client || !adminEmail) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "ITShop Rentals <onboarding@resend.dev>",
      to: adminEmail,
      subject: `New rental order ${params.reference}`,
      html: `<p>${params.customerName} submitted rental order <strong>${params.reference}</strong>.</p><p>Total: ${formatNaira(params.total)}</p>`
    },
    {
      headers: {
        "Idempotency-Key": `admin-order-alert-${params.reference}`
      }
    }
  );
}

export async function sendAdminRentalReminder(params: {
  reference: string;
  customerName: string;
  customerEmail: string;
  returnDate: string;
  reminderLabel: string;
  adminUrl: string;
  idempotencyKey: string;
}) {
  const client = getResend();
  const adminEmail = process.env.ADMIN_ALERT_EMAIL;
  if (!client || !adminEmail) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "ITShop Rentals <onboarding@resend.dev>",
      to: adminEmail,
      subject: `Rental return reminder: ${params.reference}`,
      html: `
        <p><strong>${params.reminderLabel}</strong></p>
        <p>Order <strong>${params.reference}</strong> for ${params.customerName} (${params.customerEmail}) has return date ${params.returnDate}.</p>
        <p><a href="${params.adminUrl}">Open admin order</a></p>
      `
    },
    {
      headers: {
        "Idempotency-Key": params.idempotencyKey
      }
    }
  );
}

export async function sendLeadMagnetEmail(params: {
  to: string;
  name?: string;
  leadCaptureId: string;
  title: string;
  subject: string;
  preview: string;
  pdfUrl: string;
}) {
  const client = getResend();
  if (!client) return { skipped: true };

  return client.emails.send(
    {
      from: process.env.RESEND_FROM_EMAIL ?? "ITShop Rentals <onboarding@resend.dev>",
      to: params.to,
      subject: params.subject,
      react: LeadMagnetEmail({
        name: params.name,
        title: params.title,
        preview: params.preview,
        pdfUrl: params.pdfUrl
      })
    },
    {
      headers: {
        "Idempotency-Key": `lead-magnet-${params.leadCaptureId}`
      }
    }
  );
}
