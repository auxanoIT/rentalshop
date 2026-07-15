import { ArrowRight, CalendarDays, FileCheck2, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";

import type { PolicyBlock, PolicyPageContent } from "@/lib/policies";

const policyLinks = [
  { href: "/terms-and-conditions", label: "Terms and conditions" },
  { href: "/rental-agreement", label: "Rental agreement" },
  { href: "/delivery-return-policy", label: "Delivery and returns" },
  { href: "/privacy-policy", label: "Privacy policy" }
];

function formatPolicyDate(date?: string) {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("en-NG", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(parsed);
}

function headingId(block: PolicyBlock, index: number) {
  const slug = block.text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || `section-${index + 1}`;
}

export function PolicyPageTemplate({ page }: { page: PolicyPageContent }) {
  const lastUpdated = formatPolicyDate(page.lastUpdated);
  const headings = page.body
    .map((block, index) => ({ block, index, id: headingId(block, index) }))
    .filter(({ block }) => block.style === "h2");

  return (
    <main className="min-h-screen bg-[#f4f8f5]">
      <header className="relative overflow-hidden border-b bg-[#073d2d] text-white">
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-primary/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#8ce0b0]/15 blur-3xl" />
        <div className="container-page relative py-14 text-center md:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            <FileCheck2 className="h-4 w-4 text-[#8ce0b0]" aria-hidden />
            Legal and policy centre
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tight md:text-5xl">
            {page.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/68">
            Clear information about how ITShop manages rentals, customer responsibilities, service delivery, and data.
          </p>
          {lastUpdated || page.version ? (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm text-white/65">
              {lastUpdated ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1.5">
                  <CalendarDays className="h-4 w-4 text-[#8ce0b0]" aria-hidden />
                  Last updated {lastUpdated}
                </span>
              ) : null}
              {page.version ? <span className="rounded-full bg-white/8 px-3 py-1.5">Version {page.version}</span> : null}
            </div>
          ) : null}
        </div>
      </header>

      <div className="container-page grid gap-8 py-12 md:py-16 lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start">
        <aside className="grid gap-5 lg:sticky lg:top-24">
          {headings.length ? (
            <nav className="rounded-2xl border bg-white p-5 shadow-[0_12px_35px_rgba(20,54,41,0.05)]" aria-label="On this page">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">On this page</p>
              <div className="mt-4 grid gap-1">
                {headings.map(({ block, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="rounded-lg border-l-2 border-transparent px-3 py-2 text-sm leading-5 text-muted-foreground transition hover:border-primary hover:bg-secondary/60 hover:text-foreground"
                  >
                    {block.text}
                  </a>
                ))}
              </div>
            </nav>
          ) : null}

          <div className="rounded-2xl bg-[#e8f4ed] p-5">
            <ShieldCheck className="h-6 w-6 text-primary" aria-hidden />
            <h2 className="mt-4 font-semibold">Need clarification?</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Contact ITShop before placing an order if any part of this document is unclear.
            </p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Contact support
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </aside>

        <article className="mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border bg-white shadow-[0_22px_65px_rgba(20,54,41,0.08)]">
          <div className="border-b bg-[#fbfcfb] px-6 py-5 sm:px-10 md:px-14">
            <div className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <p>
                Please read this document carefully. It forms part of the information used to explain ITShop&apos;s rental service and customer obligations.
              </p>
            </div>
          </div>

          <div className="px-6 py-9 sm:px-10 sm:py-12 md:px-14 md:py-14">
            <div className="mx-auto max-w-3xl leading-8 text-[#4d5951]">
              {page.body.map((block, index) => {
                const key = `${block.text}-${index}`;
                const id = headingId(block, index);

                if (block.listItem) {
                  return (
                    <div key={key} className="my-4 flex gap-4 rounded-xl bg-[#f8faf9] px-4 py-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      <p>{block.text}</p>
                    </div>
                  );
                }

                if (block.style === "h2") {
                  return (
                    <h2
                      key={key}
                      id={id}
                      className="mb-4 mt-11 scroll-mt-24 border-t pt-10 text-2xl font-semibold leading-tight tracking-tight text-foreground first:mt-0 first:border-t-0 first:pt-0 md:text-3xl"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.style === "h3") {
                  return (
                    <h3 key={key} id={id} className="mb-3 mt-8 scroll-mt-24 text-xl font-semibold leading-tight text-foreground">
                      {block.text}
                    </h3>
                  );
                }

                return (
                  <p key={key} className="my-5 text-[1.02rem]">
                    {block.text}
                  </p>
                );
              })}
            </div>
          </div>

          <footer className="border-t bg-[#fbfcfb] px-6 py-7 sm:px-10 md:px-14">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">Questions about this policy?</p>
                  <p className="text-xs text-muted-foreground">Our team can help explain the next step.</p>
                </div>
              </div>
              <Link href="/contact" className="text-sm font-semibold text-primary hover:underline">
                Speak with ITShop
              </Link>
            </div>
          </footer>
        </article>
      </div>

      <section className="border-t bg-white">
        <div className="container-page py-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Policy centre</p>
              <h2 className="mt-2 text-2xl font-semibold">Related documents</h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-muted-foreground">
              Review the complete set of terms that support a clear and accountable rental process.
            </p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {policyLinks.map((link) => {
              const active = link.href === `/${page.slug}`;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center justify-between rounded-xl border p-4 text-sm font-semibold transition ${
                    active ? "border-primary bg-secondary text-primary" : "bg-white hover:border-primary/40 hover:shadow-sm"
                  }`}
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
