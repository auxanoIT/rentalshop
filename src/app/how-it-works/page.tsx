import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Laptop,
  PackageCheck,
  Plus,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { HowItWorksSteps } from "@/components/seo/how-it-works-steps";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How IT Equipment Rental Works in Nigeria | ITShop",
  description:
    "Learn how to rent laptops and IT equipment from ITShop Equipment Leasing. Choose equipment, submit details, pay securely, verify documents, receive delivery, and return when done.",
  path: "/how-it-works",
});

const gettingStartedSteps = [
  {
    title: "Choose your tech",
    description:
      "Select the laptop specification, quantity, and rental period that fits your work, training, exam, or event.",
    image: "/images/how-it-works/step-choose-clean.webp",
    imageAlt:
      "Nigerian professional comparing rental laptop options before placing an ITShop order",
    badge: "Flexible terms",
  },
  {
    title: "Check out",
    description:
      "Submit your contact details, delivery address, rental purpose, and payment preference without creating an account.",
    image: "/images/how-it-works/step-checkout-clean.webp",
    imageAlt:
      "Nigerian customer completing identity and checkout details for a laptop rental",
    badge: "No account needed",
  },
  {
    title: "Use it, love it",
    description:
      "ITShop confirms your order, prepares the devices, and arranges delivery before your rental start date.",
    image: "/images/how-it-works/step-delivery-clean.webp",
    imageAlt:
      "ITShop delivery support handing a laptop rental package to a Nigerian business customer",
    badge: "Delivery support",
  },
  {
    title: "Return and review",
    description:
      "Return the equipment on the agreed date. The team inspects the devices, clears the return, and closes the order.",
    image: "/images/how-it-works/step-return-clean.webp",
    imageAlt:
      "ITShop technician inspecting a returned laptop before closing a rental order",
    badge: "Checked returns",
  },
];

const benefits = [
  {
    icon: Banknote,
    title: "Save capital",
    description:
      "Avoid large upfront device purchases and pay only for the period you need.",
  },
  {
    icon: CalendarDays,
    title: "Stay flexible",
    description:
      "Rent daily, weekly, monthly, or for a custom project timeline.",
  },
  {
    icon: BadgeCheck,
    title: "Use verified devices",
    description:
      "Laptops are checked for condition, specification, and readiness before release.",
  },
  {
    icon: ClipboardCheck,
    title: "Keep records clear",
    description:
      "Orders, payments, documents, delivery, and returns are tracked for admin review.",
  },
];

const packageFeatures = [
  "Guest checkout without forcing account creation",
  "Transparent rental price before final submission",
  "Secure online payment powered by Paystack",
  "Identity and document verification before device release",
  "Delivery scheduling and return tracking",
  "Admin-reviewed orders from checkout to closure",
];

const trustItems = [
  {
    icon: Laptop,
    title: "Business-grade equipment",
    description:
      "Rent dependable laptops and professional IT equipment for real work needs.",
  },
  {
    icon: ShieldCheck,
    title: "Verified rentals",
    description:
      "Identity and documents are reviewed before devices are released.",
  },
  {
    icon: Truck,
    title: "Delivery coordination",
    description:
      "The team confirms timing and location before dispatching rental devices.",
  },
  {
    icon: PackageCheck,
    title: "Return inspection",
    description:
      "Returned devices are checked and documented so every order closes properly.",
  },
];

const faqItems = [
  {
    question: "Do I need an account before renting?",
    answer:
      "No. ITShop supports guest checkout. You only need to submit the details required to review and process your rental.",
  },
  {
    question: "Can businesses rent in bulk?",
    answer:
      "Yes. Businesses, training centres, schools, event organisers, NGOs, and remote teams can request multiple laptops or a custom quote.",
  },
  {
    question: "What happens before delivery?",
    answer:
      "The team reviews payment, rental details, and verification documents before preparing the equipment for delivery.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "How It Works", href: "/how-it-works" },
        ])}
      />
      <main>
        <section className="overflow-hidden border-b bg-[#f6fbf8]">
          <div className="container-page py-5 md:py-8">
            <article className="relative overflow-hidden rounded-lg border bg-card shadow-sm md:min-h-[560px]">
              <div className="relative min-h-[250px] bg-[#eaf7f0] md:absolute md:inset-0 md:min-h-0">
                <Image
                  src="/images/how-it-works/hero-rental-flow.webp"
                  alt="Nigerian office team using delivered ITShop rental laptops"
                  fill
                  priority
                  quality={90}
                  className="object-cover object-center"
                  sizes="(min-width: 768px) 1180px, 100vw"
                />
              </div>
              <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,#fff_0%,rgba(255,255,255,0.98)_32%,rgba(255,255,255,0.92)_44%,rgba(255,255,255,0.72)_52%,rgba(255,255,255,0.38)_60%,transparent_70%)] md:block" />
              <div className="relative z-10 flex flex-col justify-center p-6 sm:p-8 md:min-h-[560px] md:max-w-[620px] lg:p-12">
                <h1 className="mt-4 text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl">
                  Renting IT equipment should feel simple
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
                  Choose the laptops or IT equipment you need, submit your
                  details, complete payment and verification, then receive
                  work-ready devices for your project, training, exam, event, or
                  temporary team setup in Nigeria.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <Link href="/equipment/laptops">
                      Browse laptops
                      <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/contact">Request bulk quote</Link>
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </section>

        <HowItWorksSteps
          heading="Getting Started with ITShop"
          steps={gettingStartedSteps}
          ctaLabel="Rent now"
          ctaHref="/equipment/laptops"
        />

        <section className="border-y bg-card">
          <div className="container-page py-14">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Tech on your terms
              </p>
              <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                The Benefits of Renting
              </h2>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex flex-col items-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                    <benefit.icon
                      className="h-7 w-7 text-primary"
                      aria-hidden
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#f3f8f5]">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(circle at 12% 18%, rgba(8,116,67,0.12), transparent 28%), radial-gradient(circle at 92% 85%, rgba(8,116,67,0.08), transparent 24%)",
            }}
          />
          <div className="container-page relative grid gap-8 py-16 md:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
            <div className="rounded-2xl bg-[#073d2d] p-7 text-white shadow-[0_24px_70px_rgba(7,61,45,0.18)] sm:p-9 lg:sticky lg:top-24 lg:self-start">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
                Included in every rental
              </span>
              <h2 className="mt-6 max-w-md text-3xl font-semibold leading-tight md:text-4xl">
                All Part of the Package
              </h2>
              <p className="mt-5 max-w-lg leading-7 text-white/72">
                ITShop keeps every stage of your rental organised—from a clear
                order and secure payment to verification, delivery, and final
                return.
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-white/12 pt-6 text-sm text-white/75">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#8ce0b0]" aria-hidden />
                <span>A documented process designed for accountable rentals.</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {packageFeatures.map((feature, index) => (
                <article
                  key={feature}
                  className="group min-h-40 rounded-2xl border border-[#dce9e1] bg-white p-6 shadow-[0_12px_35px_rgba(20,54,41,0.06)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_45px_rgba(20,54,41,0.1)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.18em] text-muted-foreground/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 transition group-hover:bg-primary">
                      <CheckCircle2 className="h-4 w-4 text-primary transition group-hover:text-white" aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-7 text-base font-semibold leading-7 text-foreground">
                    {feature}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#052f24] text-white">
          <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 rounded-full border border-white/10" />
          <div className="container-page relative py-16 md:py-20">
            <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8ce0b0]">
                  A safer rental process
                </p>
                <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight md:text-4xl">
                  Rent with clarity at every step
                </h2>
              </div>
              <p className="max-w-2xl leading-7 text-white/65 lg:justify-self-end">
                Clear checks and coordinated handovers protect the equipment,
                your project timeline, and everyone responsible for the order.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {trustItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.08]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                    <item.icon className="h-5 w-5 text-[#8ce0b0]" aria-hidden />
                  </div>
                  <h3 className="mt-6 text-base font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/62">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fbfcfb]">
          <div className="container-page grid gap-10 py-16 md:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Need to know
              </p>
              <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight md:text-4xl">
                Common rental questions
              </h2>
              <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                Quick answers about accounts, bulk requests, verification, and
                what happens before your equipment is delivered.
              </p>
              <Link
                href="/faq"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Visit the full help centre
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border bg-white shadow-[0_18px_50px_rgba(20,54,41,0.07)]">
              {faqItems.map((item, index) => (
                <details
                  key={item.question}
                  className="group border-b last:border-b-0"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-6 font-semibold marker:content-none sm:px-7 [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                      <Plus className="h-4 w-4 transition-transform duration-200 group-open:rotate-45" aria-hidden />
                    </span>
                  </summary>
                  <div className="px-6 pb-6 sm:px-7">
                    <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
                      {item.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fbfcfb] pb-16 md:pb-20">
          <div className="container-page">
            <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#087443_0%,#05653b_48%,#034a31_100%)] px-6 py-10 text-white shadow-[0_25px_70px_rgba(8,116,67,0.2)] sm:px-10 md:px-12 md:py-12">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-[#8ce0b0]/15 blur-3xl" />
              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
                    Your next rental starts here
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Ready to rent?</h2>
                  <p className="mt-4 max-w-2xl leading-7 text-white/72">
                    Browse available laptops, choose your rental period, and
                    place your order. For teams or special specifications,
                    request a quote and ITShop will confirm availability.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                    <Link href="/equipment/laptops">
                      Browse laptops
                      <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/25 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                  >
                    <Link href="/contact">Request a quote</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
