import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact ITShop Equipment Leasing",
  description: "Contact ITShop Equipment Leasing for laptop rental, bulk rental, CBT exam rental, and custom IT equipment requests.",
  path: "/contact"
});

const reviewItems = [
  "Equipment availability and rental dates",
  "Payment, deposit, and required documents",
  "Delivery arrangements and return terms",
];

function subjectFromRequest(request?: string) {
  if (!request) return "";

  const readableRequest = request
    .slice(0, 120)
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return readableRequest ? `Rental request: ${readableRequest}` : "";
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ request?: string }>;
}) {
  const query = searchParams ? await searchParams : undefined;

  return (
    <main>
      <section className="border-b bg-[#edf7f1]">
        <div className="container-page py-12 md:py-16">
          <p className="text-sm font-semibold text-primary">Contact</p>
          <div className="mt-3 grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.55fr)] lg:items-end lg:gap-16">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Send a rental request
            </h1>
            <p className="max-w-xl leading-7 text-muted-foreground">
              Use this form for custom specifications, bulk quantities,
              equipment that is not listed, or project details that need admin
              review.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-10 md:py-14 lg:grid-cols-[minmax(300px,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-8">
        <aside className="overflow-hidden rounded-lg bg-[#075b37] text-white lg:sticky lg:top-28">
          <div className="p-6 md:p-8">
            <p className="text-sm font-semibold text-white/70">
              Talk to the rental team
            </p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight">
              Choose the quickest way to reach us
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Share your quantity, dates, city, and preferred specification so
              we can guide your request.
            </p>
          </div>

          <div className="border-y border-white/15">
            <a
              href="tel:+2348179793275"
              className="group flex items-center gap-4 border-b border-white/15 px-6 py-4 transition-colors hover:bg-white/10 md:px-8"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center bg-white/10">
                <Phone className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-white/60">Call us</span>
                <span className="mt-0.5 block font-semibold">
                  +234 817 979 3275
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-white/55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            <a
              href="https://wa.me/2348179793275?text=Hello%20ITShop%2C%20I%20want%20to%20make%20an%20equipment%20rental%20request."
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 border-b border-white/15 px-6 py-4 transition-colors hover:bg-white/10 md:px-8"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center bg-white/10">
                <MessageCircle className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-white/60">WhatsApp</span>
                <span className="mt-0.5 block font-semibold">
                  Chat with ITShop
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-white/55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            <a
              href="mailto:support@itshop.ng"
              className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-white/10 md:px-8"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center bg-white/10">
                <Mail className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-white/60">Email</span>
                <span className="mt-0.5 block break-all font-semibold">
                  support@itshop.ng
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-white/55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </div>

          <div className="p-6 md:p-8">
            <p className="font-semibold">Admin review covers:</p>
            <div className="mt-4 grid gap-3 text-sm text-white/75">
              {reviewItems.map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8ee0b7]"
                    aria-hidden
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-3 border-t border-white/15 pt-5 text-sm text-white/70">
              <Clock3 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <p>
                Include complete project details to help the team review your
                request faster.
              </p>
            </div>
          </div>
        </aside>

        <ContactForm defaultSubject={subjectFromRequest(query?.request)} />
      </section>
    </main>
  );
}
