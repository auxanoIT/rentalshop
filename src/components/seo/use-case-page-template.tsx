import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/rental/product-card";
import { HowItWorksSteps } from "@/components/seo/how-it-works-steps";
import { RentSafelySection } from "@/components/seo/rent-safely-section";
import { UseCaseSeoHero } from "@/components/seo/use-case-seo-hero";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd } from "@/lib/seo";
import { getPublicProducts } from "@/lib/server/modules/products/product.service";

type Section1Item = string;

type Benefit = {
  title: string;
  description: string;
  icon?: string;
};

type Step = {
  title: string;
  description: string;
};

export type UseCasePageProps = {
  /* Hero */
  heroH1: string;
  heroSubtext: string;
  heroPrimaryCta: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCta: string;
  heroSecondaryCtaHref: string;
  heroImage: string;
  heroImageAlt: string;

  /* Section 1 — feature list */
  section1Heading: string;
  section1Subheading: string;
  section1Items: Section1Item[];
  section1Image: string;
  section1ImageAlt: string;

  /* Section 2 — benefits */
  section2Eyebrow: string;
  section2Heading: string;
  section2Benefits: Benefit[];

  /* Section 4 — how it works */
  section4Steps: Step[];

  /* Related pages */
  relatedPages: Array<{ href: string; label: string }>;

  /* Breadcrumbs */
  breadcrumbs: Array<{ name: string; href: string }>;

  /* SEO keywords hint */
  seoKeywords?: string;
};

const relatedPageCards: Record<
  string,
  { body: string; image: string; imageAlt: string }
> = {
  "/business-laptop-rental-nigeria": {
    body: "Rent laptops for staff, short projects, onboarding, and business expansion.",
    image: "/images/use-cases/businesses.webp",
    imageAlt: "Business laptop rental for Nigerian teams",
  },
  "/laptop-rental-for-training-centres-nigeria": {
    body: "Equip bootcamps, workshops, and digital skills classes with ready laptops.",
    image: "/images/use-cases/training.webp",
    imageAlt: "Laptop rental for training centres in Nigeria",
  },
  "/remote-team-laptop-rental-nigeria": {
    body: "Support remote workers and distributed teams with clean rental laptops.",
    image: "/images/use-cases/remote.webp",
    imageAlt: "Remote team laptop rental in Nigeria",
  },
  "/bulk-laptop-rental": {
    body: "Order multiple laptops in one rental request with one delivery plan.",
    image: "/images/use-cases/hero-training.webp",
    imageAlt: "Bulk laptop rental for Nigerian teams",
  },
  "/laptop-rental-price": {
    body: "Review laptop rental pricing before choosing your device and dates.",
    image: "/images/categories/computers.webp",
    imageAlt: "Laptop rental price options",
  },
  "/equipment/laptops": {
    body: "Browse available Core i5 and Core i7 laptops ready for rental checkout.",
    image: "/images/categories/computers.webp",
    imageAlt: "Available laptop rental products",
  },
  "/how-it-works": {
    body: "See how checkout, admin review, payment, delivery, tracking, and return work.",
    image: "/images/how-it-works/step-delivery-clean.webp",
    imageAlt: "How ITShop laptop rental works",
  },
  "/laptop-rental-for-schools-exams-nigeria": {
    body: "Rent laptops for school programmes, assessments, CBT-style setups, and exams.",
    image: "/images/use-cases/schools.webp",
    imageAlt: "Laptop rental for schools and exams in Nigeria",
  },
  "/event-it-equipment-rental-nigeria": {
    body: "Support registration desks, speakers, presentations, and event operations.",
    image: "/images/use-cases/events.webp",
    imageAlt: "Event IT equipment rental in Nigeria",
  },
  "/it-equipment-rental-for-ngos-institutions-nigeria": {
    body: "Rent devices for programmes, field teams, community centres, and institutions.",
    image: "/images/use-cases/ngos.webp",
    imageAlt: "IT equipment rental for NGOs in Nigeria",
  },
  "/laptop-rental-for-individuals-nigeria": {
    body: "Rent a laptop for interviews, freelance work, exams, travel, or urgent tasks.",
    image: "/images/use-cases/individuals.webp",
    imageAlt: "Laptop rental for individuals in Nigeria",
  },
};

export async function UseCasePageTemplate(props: UseCasePageProps) {
  const products = (await getPublicProducts()).filter(
    (product) =>
      product.categorySlug === "laptops" && product.status === "ACTIVE",
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(props.breadcrumbs)} />
      <main>
        {/* Hero Section */}
        <UseCaseSeoHero
          h1={props.heroH1}
          subtext={props.heroSubtext}
          primaryCta={props.heroPrimaryCta}
          primaryCtaHref={props.heroPrimaryCtaHref}
          secondaryCta={props.heroSecondaryCta}
          secondaryCtaHref={props.heroSecondaryCtaHref}
          image={props.heroImage}
          imageAlt={props.heroImageAlt}
        />

        {/* Section 1: Feature List — content left, image right */}
        <section className="bg-background">
          <div className="container-page grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">
                {props.section1Heading}
              </h2>
              <p className="mt-2 text-base font-medium text-primary">
                {props.section1Subheading}
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {props.section1Items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-4/3 overflow-hidden rounded-xl border shadow-sm">
              <Image
                src={props.section1Image}
                alt={props.section1ImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Benefits — icon grid */}
        <RentSafelySection
          eyebrow={props.section2Eyebrow}
          heading={props.section2Heading}
          benefits={props.section2Benefits}
        />

        {/* Section 3: Recommended Equipment */}
        <section className="bg-background">
          <div className="container-page py-14">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="mt-2 text-2xl font-semibold">
                  Recommended rental equipment
                </h2>
              </div>
              <Button asChild variant="outline">
                <Link href="/laptop-rental-price">Compare prices</Link>
              </Button>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index === 0}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: How It Works Steps */}
        <HowItWorksSteps steps={props.section4Steps} />

        {/* Related Pages */}
        <section className="border-t bg-card">
          <div className="container-page py-12">
            <h2 className="text-2xl font-semibold">Related rental pages</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {props.relatedPages.map((link) => {
                const card = relatedPageCards[link.href] ?? {
                  body: "Explore another ITShop rental page for Nigerian customers.",
                  image: "/images/categories/computers.webp",
                  imageAlt: link.label,
                };

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group overflow-hidden rounded-lg border bg-background transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] bg-muted">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold">{link.label}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {card.body}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                        Open page
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
