import {
  ArrowRight,
  ClipboardCheck,
  Factory,
  Laptop,
  Leaf,
  PackageCheck,
  Recycle,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Truck,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sustainable IT Equipment Rental in Nigeria | ITShop",
  description:
    "Learn how ITShop supports access over ownership through laptop rental, device review, reuse, and more responsible short-term IT equipment access in Nigeria.",
  path: "/sustainability",
});

const impactCards = [
  {
    icon: RotateCcw,
    title: "Access over ownership",
    body:
      "Customers can rent laptops and IT equipment for the period they need instead of buying hardware for short-term work.",
  },
  {
    icon: Wrench,
    title: "Reviewed before reuse",
    body:
      "Returned devices can be inspected, cleaned, documented, and prepared before the next rental order is approved.",
  },
  {
    icon: Laptop,
    title: "Less idle hardware",
    body:
      "Rental helps teams avoid keeping unused laptops in offices, stores, schools, or training rooms after a project ends.",
  },
];

const traditionalAccess = [
  {
    icon: Factory,
    title: "Produce",
    body:
      "Buying new devices for every temporary project increases demand for manufacturing, shipping, packaging, and storage.",
  },
  {
    icon: PackageCheck,
    title: "Buy",
    body:
      "Teams often pay the full cost of equipment even when the device is only needed for a training, exam, event, or project.",
  },
  {
    icon: Laptop,
    title: "Underuse",
    body:
      "After the work ends, laptops and accessories may sit unused while another customer still needs similar equipment.",
  },
  {
    icon: Trash2,
    title: "Dispose",
    body:
      "Short device lifecycles and poor storage habits can push electronics closer to waste before their useful life is finished.",
  },
];

const rentalModel = [
  {
    icon: ClipboardCheck,
    title: "Choose",
    body:
      "Select the laptop or IT equipment, quantity, rental dates, and purpose that matches the actual job.",
  },
  {
    icon: Truck,
    title: "Use",
    body:
      "Use the devices for training, exams, office work, events, field operations, or temporary team projects.",
  },
  {
    icon: RotateCcw,
    title: "Return",
    body:
      "Return the equipment after the rental period so admin can review the order and close the rental flow.",
  },
  {
    icon: ShieldCheck,
    title: "Review",
    body:
      "Inspection, document checks, payment status, delivery notes, and return handling keep the process traceable.",
  },
  {
    icon: Recycle,
    title: "Reuse",
    body:
      "Where devices remain fit for work, they can support another customer instead of becoming idle stock.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Sustainability", href: "/sustainability" },
        ])}
      />
      <main>
        <section className="overflow-hidden border-b bg-[#f6fbf8]">
          <div className="container-page grid min-h-[620px] items-center gap-10 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                Sustainable access to tech
              </p>
              <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
                Access over ownership
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-9 text-muted-foreground">
                Technology helps Nigerian teams do more, but not every project needs a permanent device purchase.
                ITShop rental gives customers access to the equipment they need, for the period they need it,
                while helping useful devices stay in circulation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/equipment/computers?filter=rentalPlan%3D24">
                    Rent equipment
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/how-it-works">How rental works</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-primary/10" aria-hidden />
              <div className="relative overflow-hidden rounded-lg border bg-card shadow-2xl">
                <div className="relative aspect-[5/4]">
                  <Image
                    src="/images/hero/rent-laptops-training.webp"
                    alt="Nigerian professional using a rental laptop in an office"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-card">
          <div className="container-page py-14 lg:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                Our practical impact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                A more responsible way to access IT equipment
              </h2>
              <p className="mt-4 text-muted-foreground">
                We are not claiming perfect sustainability. The goal is practical: reduce unnecessary short-term
                purchases, keep useful devices working, and make equipment access easier for Nigerian teams.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {impactCards.map((item) => (
                <article key={item.title} className="rounded-lg border bg-background p-6 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <item.icon className="h-8 w-8" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y bg-[#f6fbf8]">
          <div className="container-page py-14 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                  Traditional ways of access
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  The linear route creates waste before the work is even finished
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {traditionalAccess.map((item) => (
                  <article key={item.title} className="rounded-lg border bg-card p-5">
                    <item.icon className="h-8 w-8 text-primary" aria-hidden />
                    <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-card">
          <div className="container-page py-14 lg:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                ITShop rental model
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Keep useful technology moving from one real need to the next
              </h2>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-5">
              {rentalModel.map((item, index) => (
                <article key={item.title} className="relative rounded-lg border bg-background p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <item.icon className="mt-8 h-9 w-9 text-primary" aria-hidden />
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="container-page grid gap-8 py-14 lg:grid-cols-[1fr_0.75fr] lg:items-center lg:py-18">
            <div>
              <Leaf className="h-10 w-10" aria-hidden />
              <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
                Rent what you need. Return what can serve the next customer.
              </h2>
              <p className="mt-4 max-w-2xl text-primary-foreground/80">
                For businesses, schools, training centres, NGOs, event organisers, and individuals, renting can be a
                cleaner operating choice when equipment is only needed for a defined period.
              </p>
            </div>
            <div className="rounded-lg border border-white/20 bg-white/10 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
                ITShop focus
              </p>
              <p className="mt-4 text-2xl font-semibold">
                Reliable rental, careful review, and reuse-first thinking for Nigerian IT equipment access.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
