import {
  ChevronDown,
  Inbox,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import Link from "next/link";

import { AdminShell } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { requireAdminPage } from "@/lib/server/auth/page";
import { listContactSubmissions } from "@/lib/server/modules/contact/contact.service";

function pageNumber(value?: string) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

function formatSubmittedAt(date: Date) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(date);
}

function whatsappHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string }>;
}) {
  const session = await requireAdminPage();
  const query = searchParams ? await searchParams : undefined;
  const requestedPage = pageNumber(query?.page);
  const result = await listContactSubmissions({ page: requestedPage });

  return (
    <AdminShell session={session}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">Customer contact</p>
          <h2 className="mt-1 text-2xl font-semibold">Enquiries</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Messages submitted through the contact and pre-owned enquiry forms. Open an
            enquiry to read the complete request and reply directly.
          </p>
        </div>
        <span className="text-sm text-muted-foreground">
          Page {result.page}
        </span>
      </div>

      {result.items.length === 0 ? (
        <div className="mt-6 grid min-h-64 place-items-center rounded-lg border bg-card p-8 text-center">
          <div>
            <Inbox className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
            <h3 className="mt-4 font-semibold">No enquiries on this page</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              New contact-form messages will appear here.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-lg border bg-card">
          {result.items.map((enquiry) => (
            <details
              key={enquiry.id}
              className="group border-b last:border-b-0"
            >
              <summary className="grid cursor-pointer list-none gap-3 px-4 py-4 hover:bg-muted/60 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center md:px-5">
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center bg-secondary text-secondary-foreground">
                      <Mail className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">
                        {enquiry.subject?.trim() || "Website rental enquiry"}
                      </span>
                      <span className="mt-1 block truncate text-sm text-muted-foreground">
                        {enquiry.name} · {enquiry.email}
                      </span>
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 pl-12 sm:justify-end sm:pl-0">
                  <time
                    className="whitespace-nowrap text-xs text-muted-foreground"
                    dateTime={enquiry.createdAt.toISOString()}
                  >
                    {formatSubmittedAt(enquiry.createdAt)}
                  </time>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </div>
              </summary>

              <div className="border-t bg-background px-4 py-5 md:px-5">
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px]">
                  <div>
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                      Message
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7">
                      {enquiry.message}
                    </p>
                  </div>

                  <div className="border-t pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <p className="font-semibold">{enquiry.name}</p>
                    <div className="mt-3 grid gap-2 text-sm">
                      <a
                        href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Re: ${enquiry.subject?.trim() || "Your ITShop enquiry"}`)}`}
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <Mail className="h-4 w-4" aria-hidden />
                        Reply by email
                      </a>
                      {enquiry.phone ? (
                        <>
                          <a
                            href={`tel:${enquiry.phone}`}
                            className="flex items-center gap-2 text-primary hover:underline"
                          >
                            <Phone className="h-4 w-4" aria-hidden />
                            {enquiry.phone}
                          </a>
                          <a
                            href={whatsappHref(enquiry.phone)}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 text-primary hover:underline"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden />
                            Open WhatsApp
                          </a>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between">
        {result.page > 1 ? (
          <Button asChild variant="outline">
            <Link href={`/admin/enquiries?page=${result.page - 1}`}>
              Previous
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {result.hasNext ? (
          <Button asChild variant="outline">
            <Link href={`/admin/enquiries?page=${result.page + 1}`}>Next</Link>
          </Button>
        ) : null}
      </div>
    </AdminShell>
  );
}
