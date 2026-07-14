import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/rental/product-card";
import { ClusterSeoHero } from "@/components/seo/cluster-seo-hero";
import { HowItWorksSteps } from "@/components/seo/how-it-works-steps";
import { CategoryCarousel } from "@/components/site/category-carousel";
import { Button } from "@/components/ui/button";
import type {
  LaunchProduct,
  SeoLandingPage as SeoLandingPageType,
} from "@/lib/catalog";
import { getActiveProducts } from "@/lib/catalog";
import { faqJsonLd } from "@/lib/seo";
import { getPublicProducts } from "@/lib/server/modules/products/product.service";

type RelatedLink = {
  href: string;
  title: string;
  body: string;
  image: string;
  cta?: string;
};

type PageDesign = {
  heroImage: string;
  heroImageAlt: string;
  heroOverlay: string;
  checkItOutHref: string;
  postHeroTitle: string;
  postHeroBody: string;
  discountText: string;
  discountHref: string;
  deliveryText: string;
  contentTitle: string;
  contentBody: string;
  relatedLinks: RelatedLink[];
  exploreMore?: RelatedLink;
  pricingTable?: boolean;
};

const gettingStartedSteps = [
  {
    title: "Choose your tech",
    description:
      "Pick the laptop or IT equipment, quantity, and rental period that fits your work.",
    image: "/images/how-it-works/step-choose-clean.webp",
    imageAlt: "Nigerian professional choosing a laptop for rental",
    badge: "Flexible terms",
  },
  {
    title: "Check out",
    description:
      "Submit your contact details, delivery address, rental purpose, and payment preference.",
    image: "/images/how-it-works/step-checkout-clean.webp",
    imageAlt: "Nigerian customer completing checkout for laptop rental",
    badge: "No account needed",
  },
  {
    title: "Use it, love it",
    description:
      "ITShop confirms your order, prepares the devices, and coordinates delivery.",
    image: "/images/how-it-works/step-delivery-clean.webp",
    imageAlt: "ITShop delivery support handing over a laptop rental",
    badge: "Delivery support",
  },
  {
    title: "Return and review",
    description:
      "Return the equipment on the agreed date for inspection and order closure.",
    image: "/images/how-it-works/step-return-clean.webp",
    imageAlt: "ITShop technician inspecting a returned laptop",
    badge: "Checked returns",
  },
];

const defaultDesign: PageDesign = {
  heroImage: "/images/hero/rent-laptops-training.webp",
  heroImageAlt: "Nigerian professionals using rental laptops in an office",
  heroOverlay: "Reliable Devices So You Can Get On With Your Day",
  checkItOutHref: "/equipment/laptops",
  postHeroTitle: "Rent Laptops Without the Guesswork",
  postHeroBody:
    "Choose the laptop you need, confirm your rental dates, and checkout with a process built for short projects, teams, schools, and events.",
  discountText: "Rent laptops in bulk and get up to 15% discount.",
  discountHref: "/bulk-laptop-rental",
  deliveryText: "Rent now and receive your clean laptop within 1 - 3 days.",
  contentTitle: "Ready When Your Project Is",
  contentBody:
    "Get the right laptop for a short-term project, training, or event — no purchase, no maintenance, just what you need for as long as you need it.",
  relatedLinks: [
    {
      href: "/equipment/laptops",
      title: "Available laptops",
      body: "Compare Core i5 and Core i7 rental laptops before checkout.",
      image: "/images/categories/computers.webp",
    },
    {
      href: "/bulk-laptop-rental",
      title: "Bulk laptop rental",
      body: "Order several devices for teams, events, training, or exams.",
      image: "/images/use-cases/training.webp",
    },
    {
      href: "/how-it-works",
      title: "How it works",
      body: "See the full rental process from checkout to return.",
      image: "/images/how-it-works/step-delivery-clean.webp",
    },
  ],
};

const designs: Record<string, PageDesign> = {
  "laptop-rental-lagos": {
    heroImage: "/images/hero/rent-laptops-training.webp",
    heroImageAlt: "Clean rental laptops ready for delivery in Lagos",
    heroOverlay: "Reliable Devices So You Can Get On With Your Day",
    checkItOutHref: "/equipment/laptops",
    postHeroTitle: "Rent Laptops in Lagos Without the Guesswork",
    postHeroBody:
      "Buying laptops for a two-week project is like buying a generator for one blackout. When you rent laptops in Lagos through ITShop, you pay for exactly the days you use, nothing more.",
    discountText: "Rent laptop in bulk and get up to 15% discount.",
    discountHref: "/bulk-laptop-rental",
    deliveryText: "Rent now and receive your clean laptop within 1 - 3 days.",
    contentTitle: "A Great Laptop, Without the Great Expense",
    contentBody:
      "You shouldn't need a budget meeting to get a laptop for a two-week job. ITShop makes it easy and affordable, so you can just get on with it.",
    relatedLinks: [
      {
        href: "/laptop-rental-price",
        title: "Laptop rental price",
        body: "See daily, weekly, monthly, and bulk pricing before you commit.",
        image: "/images/categories/computers.webp",
      },
      {
        href: "/business-laptop-rental-nigeria",
        title: "Business laptop rental",
        body: "Equip temporary staff, project teams, and short-term offices.",
        image: "/images/use-cases/businesses.webp",
      },
      {
        href: "/laptop-rental-for-schools-exams-nigeria",
        title: "Schools and exams",
        body: "Rent laptops for assessments, CBT-style setups, and school projects.",
        image: "/images/use-cases/schools.webp",
      },
    ],
    exploreMore: {
      href: "/event-it-equipment-rental-nigeria",
      title: "Event IT equipment rental",
      body: "Support registration desks, speaker teams, and event operations in Lagos.",
      image: "/images/use-cases/events.webp",
    },
  },
  "laptop-rental-price": {
    heroImage: "/images/how-it-works/hero-rental-flow.webp",
    heroImageAlt:
      "Laptop rental estimate and payment flow for Nigerian customers",
    heroOverlay: "Real Prices, Not Estimates You Have to Chase",
    checkItOutHref: "/equipment/laptops",
    postHeroTitle: "Laptop Rental Price in Nigeria, Without the Guesswork",
    postHeroBody:
      "Most rental sites make you request a quote just to see a number. Here, the price is the first thing you see and the last thing that changes.",
    discountText: "Rent laptops in bulk and get up to 15% discount.",
    discountHref: "/bulk-laptop-rental",
    deliveryText: "Rent now and receive your clean laptop within 1-3 days.",
    contentTitle: "Laptop Rental Prices That Actually Make Sense",
    contentBody:
      "Every rate here is the real cost of the rental — not a teaser number that grows once you're checking out.",
    relatedLinks: [
      {
        href: "/bulk-laptop-rental",
        title: "Bulk Laptop Rental",
        body: "Order 10 or more and unlock lower per-unit pricing.",
        image: "/images/use-cases/training.webp",
      },
      {
        href: "/business-laptop-rental-nigeria",
        title: "Business Laptop Rental Nigeria",
        body: "Pricing built for teams, projects, and temporary staff.",
        image: "/images/use-cases/businesses.webp",
      },
      {
        href: "/how-it-works",
        title: "How It Works",
        body: "See exactly how price, payment, and delivery fit together.",
        image: "/images/how-it-works/step-checkout-clean.webp",
      },
    ],
    exploreMore: {
      href: "/it-equipment-rental-nigeria",
      title: "IT Equipment Rental Nigeria",
      body: "Laptops are just the start. See everything else you can rent.",
      image: "/images/categories/tv-projector.webp",
    },
  },
  "bulk-laptop-rental": {
    heroImage: "/images/use-cases/hero-training.webp",
    heroImageAlt: "Bulk laptop rental setup for a Nigerian training team",
    heroOverlay: "One Order. Every Laptop Your Team Needs.",
    checkItOutHref: "/equipment/laptops",
    postHeroTitle:
      "Bulk Laptop Rental in Nigeria, Handled as One Order - Not Twenty",
    postHeroBody:
      "Renting one laptop is simple. Renting forty for a training cohort, a project team, or an event weekend usually isn't - until it's one order, one delivery window, and one person to call if something's off. That's bulk laptop rental done properly.",
    discountText: "The higher you Rent the higher your discount",
    discountHref: "/equipment/laptops",
    deliveryText:
      "Rent now and receive your clean laptops within 1-3 days, delivered as one batch.",
    contentTitle: "The Laptop Your Team Needs",
    contentBody:
      "ITShop gets you the right laptop without the cost of owning it.",
    relatedLinks: [
      {
        href: "/laptop-rental-price",
        title: "Laptop Rental Price",
        body: "See exactly how bulk pricing compares to single-unit rates.",
        image: "/images/categories/computers.webp",
      },
      {
        href: "/business-laptop-rental-nigeria",
        title: "Business Laptop Rental Nigeria",
        body: "Built for project teams, onboarding, and office expansion.",
        image: "/images/use-cases/businesses.webp",
      },
      {
        href: "/laptop-rental-for-training-centres-nigeria",
        title: "Laptop Rental for Training Centres",
        body: "Fit out a whole cohort without buying a single unit.",
        image: "/images/use-cases/training.webp",
      },
    ],
    exploreMore: {
      href: "/it-equipment-rental-nigeria",
      title: "IT Equipment Rental Nigeria",
      body: "Beyond laptops: projectors, networking gear, and more for bulk orders.",
      image: "/images/categories/wifi-rental.webp",
    },
    pricingTable: true,
  },
};

async function loadProducts() {
  try {
    return await getPublicProducts();
  } catch (error) {
    console.error("Unable to load public products for SEO landing page", error);
    return getActiveProducts();
  }
}

function getDesign(slug: string) {
  return designs[slug] ?? defaultDesign;
}

const postHeroBenefits = [
  { icon: CreditCard, label: "Clear rental cost" },
  { icon: ShieldCheck, label: "No hidden guesswork" },
  { icon: PackageCheck, label: "Flexible rental dates" },
  { icon: Truck, label: "Delivery support" },
];

function PricingTable() {
  return (
    <div className="mt-8 overflow-hidden rounded-lg border bg-card">
      <div className="grid grid-cols-3 bg-secondary px-4 py-3 text-sm font-semibold">
        <span>Order size</span>
        <span>Minimum rental period</span>
        <span>Discount</span>
      </div>
      {[
        ["1-9 units", "7 days", "Standard rate"],
        ["10+ units", "2 days", "Up to 15% off standard rate"],
      ].map((row) => (
        <div
          key={row[0]}
          className="grid grid-cols-3 border-t px-4 py-4 text-sm"
        >
          {row.map((cell) => (
            <span key={cell}>{cell}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

function RelatedCard({ link }: { link: RelatedLink }) {
  return (
    <Link
      href={link.href}
      className="group overflow-hidden rounded-lg border bg-card transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
    >
      <div className="relative aspect-[16/10] bg-muted">
        <Image
          src={link.image}
          alt={link.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{link.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {link.body}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          {link.cta ?? "Open page"}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export async function SeoLandingPage({ page }: { page: SeoLandingPageType }) {
  const design = getDesign(page.slug);
  const products = (await loadProducts()).filter(
    (product) =>
      product.categorySlug === "laptops" &&
      ["ACTIVE", "REQUEST_ONLY"].includes(product.status),
  );
  const featuredProducts: LaunchProduct[] = products.slice(0, 3);
  return (
    <>
      <JsonLd data={faqJsonLd(page.faqs)} />
      <main>
        <ClusterSeoHero key={page.slug} currentSlug={page.slug} />

        <section className="bg-card">
          <div className="container-page py-14 md:py-20">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-3xl font-black leading-tight text-foreground md:text-4xl lg:text-5xl">
                {design.postHeroTitle}
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
                {design.contentBody}
              </p>
              <Button asChild size="lg" className="mt-8 rounded-md px-8">
                <Link href={design.checkItOutHref}>
                  Check it out
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {postHeroBenefits.map((benefit) => (
                <div
                  key={benefit.label}
                  className="flex items-center justify-center gap-3 text-base font-semibold text-foreground"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-muted">
                    <benefit.icon
                      className="h-6 w-6 text-primary"
                      aria-hidden
                    />
                  </span>
                  {benefit.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        <CategoryCarousel />

        <section className="container-page py-12">
          <div className="overflow-hidden rounded-2xl bg-primary text-primary-foreground">
            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col justify-center p-8 md:p-12">
                <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">
                  {design.discountText}
                </h2>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="mt-7 w-fit rounded-full"
                >
                  <Link href={design.discountHref}>
                    Start now
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </div>
              <div className="relative min-h-[300px]">
                <Image
                  src="/images/use-cases/training.webp"
                  alt="Bulk laptop rental for Nigerian training teams"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {featuredProducts.length ? (
          <section className="container-page py-12">
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold text-primary">
                  Popular laptop options
                </p>
                <h2 className="mt-2 text-3xl font-semibold">
                  Choose a rental laptop
                </h2>
              </div>
              <Button asChild variant="outline">
                <Link href="/equipment/laptops">Show all</Link>
              </Button>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {featuredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index === 0}
                />
              ))}
            </div>
          </section>
        ) : null}

        <section className="container-page py-12">
          <div className="grid gap-5 md:grid-cols-3">
            {design.relatedLinks.map((link) => (
              <RelatedCard key={link.href} link={link} />
            ))}
          </div>
        </section>

        <section className="border-y bg-[#f7fbf8]">
          <div className="container-page grid gap-8 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-muted">
              <Image
                src="/images/how-it-works/step-delivery-clean.webp"
                alt="Clean laptop rental delivered to a Nigerian customer"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">
                {design.deliveryText}
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Device preparation, order review, payment confirmation, and
                delivery planning all stay traceable from checkout to return.
              </p>
            </div>
          </div>
        </section>

        <section className="container-page py-14">
          <div className="mx-auto max-w-4xl">
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl text-center">
              {design.contentTitle}
            </h2>
            <div className="mt-6 grid gap-5 text-center text-lg leading-8 text-muted-foreground text-center">
              <p>{design.contentBody}</p>
            </div>
            {design.pricingTable ? <PricingTable /> : null}
          </div>
        </section>

        <HowItWorksSteps
          heading="Getting Started with ITShop"
          steps={gettingStartedSteps}
          ctaLabel="Find out more"
          ctaHref="/how-it-works"
        />

        <section className="border-y bg-card mb-5">
          <div>
            <div>
              <h2 className="text-2xl font-semibold text-center">
                Laptop rental questions Nigerian customers ask before checkout
              </h2>
            </div>
            <div className="text-center">
              {page.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-lg border bg-background p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold">
                    {faq.question}
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary transition group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t bg-primary text-primary-foreground">
          <div className="container-page flex flex-col justify-between gap-6 py-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold">
                Ready to rent with ITShop?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
                Choose your device, select your rental period, and let&apos;s
                handle the remaining.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="rounded-full"
            >
              <Link href="/equipment/laptops">
                Rent a laptop
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
