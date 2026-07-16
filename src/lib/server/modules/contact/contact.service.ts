import { z } from "zod";

import { getPrisma, hasDatabaseUrl } from "@/lib/server/db/prisma";
import { sendAdminPushNotification } from "@/lib/server/modules/notifications/admin-push.service";
import { sendAdminOrderAlert } from "@/lib/server/modules/notifications/resend.service";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(5)
});

export async function createContactSubmission(payload: unknown) {
  const input = contactSchema.parse(payload);

  if (!hasDatabaseUrl()) {
    await sendAdminOrderAlert({
      reference: "CONTACT",
      customerName: input.name,
      total: 0
    });
    return { id: `local_contact_${Date.now()}`, ...input };
  }

  const submission = await getPrisma().contactSubmission.create({ data: input });
  await Promise.allSettled([
    sendAdminOrderAlert({
      reference: submission.id,
      customerName: input.name,
      total: 0
    }),
    sendAdminPushNotification({
      title: "New customer enquiry",
      body: "A new message was submitted through the contact page.",
      url: "/admin/enquiries",
      tag: `contact-${submission.id}`
    })
  ]);

  return submission;
}

export async function listContactSubmissions({
  page = 1,
  pageSize = 20,
}: {
  page?: number;
  pageSize?: number;
} = {}) {
  const safePage = Math.max(1, Math.floor(page));
  const safePageSize = Math.min(50, Math.max(1, Math.floor(pageSize)));

  if (!hasDatabaseUrl()) {
    return { items: [], page: safePage, hasNext: false };
  }

  const submissions = await getPrisma().contactSubmission.findMany({
    orderBy: { createdAt: "desc" },
    skip: (safePage - 1) * safePageSize,
    take: safePageSize + 1,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
      createdAt: true,
    },
  });

  return {
    items: submissions.slice(0, safePageSize),
    page: safePage,
    hasNext: submissions.length > safePageSize,
  };
}
