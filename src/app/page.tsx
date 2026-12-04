import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  CalendarDays,
  Laptop,
  Monitor,
  Printer,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { JsonLd } from "@/components/json-ld";
import { HowItWorksSteps } from "@/components/seo/how-it-works-steps";
import { BrandCarousel } from "@/components/site/brand-carousel";
import { CategoryCarousel } from "@/components/site/category-carousel";
import { HomeFaqAiSeo, homeRentalFaqs } from "@/components/site/home-faq-ai-seo";
import { HomeCustomSpecPromo } from "@/components/site/home-custom-spec-promo";
import { HomePopularProducts } from "@/components/site/home-popular-products";
import { HomeHeroCarousel } from "@/components/site/home-hero-carousel";
import { HomeRentSafely } from "@/components/site/home-rent-safely";
import { HomeRentalEstimator } from "@/components/site/home-rental-estimator";
import { LeadMagnetPopup } from "@/components/site/lead-magnet-popup";
import { UseCaseStrip } from "@/components/site/use-case-strip";
import { Button } from "@/components/ui/button";
import { faqJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { getActiveLeadMagnetFromSanity } from "@/lib/sanity/queries";
import { getPublicProducts } from "@/lib/server/modules/products/product.service";

const trustItems = [
  { icon: Banknote, label: "Clear launch pricing" },
  { icon: BadgeCheck, label: "Verified devices" },
  { icon: Truck, label: "Delivery support" },
  { icon: CalendarDays, label: "Flexible rental dates" },
  { icon: ShieldCheck, label: "Document review" },
];

const gettingStartedSteps = [
  {
    title: "Choose your tech",
    description:
      "Pick the laptop or IT equipment, quantity, and rental period that fits your work.",
    image: "/images/how-it-works/step-choose-clean.webp",
    imageAlt:
      "Nigerian professional comparing rental laptop options before placing an ITShop order",
    badge: "Flexible terms",
  },
  {
    title: "Check out",
    description:
      "Submit your contact details, delivery address, rental purpose, and payment preference.",
    image: "/images/how-it-works/step-checkout-clean.webp",
    imageAlt:
      "Nigerian customer completing identity and checkout details for a laptop rental",
    badge: "No account needed",
  },
  {
    title: "Use it, love it",
    description:
      "ITShop confirms your order, prepares the devices, and coordinates delivery.",
    image: "/images/how-it-works/step-delivery-clean.webp",
    imageAlt:
      "ITShop delivery support handing a laptop rental package to a Nigerian business customer",
    badge: "Delivery support",
  },
  {
    title: "Return and review",
    description:
      "Return the equipment on the agreed date for inspection and order closure.",
    image: "/images/how-it-works/step-return-clean.webp",
    imageAlt:
      "ITShop technician inspecting a returned laptop before closing a rental order",
    badge: "Checked returns",
  },
];

function isoDateAfter(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export default async function HomePage() {
  const [products, leadMagnet] = await Promise.all([
    getPublicProducts(),
    getActiveLeadMagnetFromSanity()
  ]);
  const rentalProducts = products.filter(
    (product) =>
      product.categorySlug === "laptops" &&
      ["ACTIVE", "REQUEST_ONLY"].includes(product.status),
  );

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={faqJsonLd(homeRentalFaqs)} />
      <main className="home-page">
        <HomeHeroCarousel />

        <section className="border-b bg-card">
          <div className="container-page grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-5">
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-sm font-medium"
              >
                <item.icon className="h-4 w-4 text-primary" aria-hidden />
                {item.label}
              </div>
            ))}
          </div>
        </section>

        <CategoryCarousel />

        <UseCaseStrip />

        <HomePopularProducts />

        <section className="container-page my-10 overflow-hidden rounded-xl border bg-[#edf7f1]" aria-labelledby="pre-owned-promo">
          <div className="grid items-center gap-4 md:grid-cols-2">
            <div className="p-6 md:p-10"><p className="text-sm font-semibold text-primary">ITshop · Pre-owned collection</p><h2 id="pre-owned-promo" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Your next laptop.<br /><span className="text-primary">Yours to keep.</span></h2><p className="mt-4 max-w-lg leading-7 text-muted-foreground">Buy a pre-owned Dell, HP, Lenovo or Apple laptop. Find the configuration and price that work for you, with each device’s condition listed.</p><div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium"><span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" aria-hidden />90-day warranty</span><span>Charger included</span></div><Button asChild className="mt-6"><Link prefetch={false} href="/pre-owned">Shop pre-owned laptops <ArrowRight aria-hidden /></Link></Button></div>
            <div className="relative aspect-[3/2]"><Image src="/images/hero/pre-owned-laptops.webp" alt="Pre-owned business laptops in the ITshop collection" fill sizes="(max-width: 768px) 100vw, 600px" className="object-contain mix-blend-multiply" /></div>
          </div>
        </section>

        <BrandCarousel />

        <HomeCustomSpecPromo />

        <HomeRentSafely />

        <HowItWorksSteps
          heading="Getting Started with ITShop"
          steps={gettingStartedSteps}
          ctaLabel="Find out more"
          ctaHref="/how-it-works"
        />

        <HomeRentalEstimator
          products={rentalProducts}
          defaultStartDate={isoDateAfter(1)}
          defaultReturnDate={isoDateAfter(8)}
        />

        <HomeFaqAiSeo />

        <section className="relative isolate overflow-hidden border-y border-[#0e6943] bg-[#075b37] text-white">
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />

          <div className="container-page grid gap-8 py-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-14">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                Need 10+ laptops or a custom spec?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
                Send quantity, dates, city, software needs, and preferred
                specifications for admin review.
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 lg:items-end">
              <div className="flex items-center gap-2" aria-hidden>
                {[Laptop, Monitor, Printer, Building2].map((Icon, index) => (
                  <span
                    key={index}
                    className="grid h-10 w-10 place-items-center border border-white/20 bg-white/10 text-white/90"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="min-h-14 bg-white px-7 text-base text-[#075b37] shadow-lg shadow-black/10 hover:bg-[#e9f5ef]"
              >
                <Link prefetch={false} href="/contact">
                  Send request
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <LeadMagnetPopup offer={leadMagnet} />
    </>
  );
}
