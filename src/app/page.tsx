import { BadgeCheck, Banknote, Building2, CalendarDays, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/rental/product-card";
import { CategoryCarousel } from "@/components/site/category-carousel";
import { HomeHeroCarousel } from "@/components/site/home-hero-carousel";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { organizationJsonLd } from "@/lib/seo";
import { getPublicProducts } from "@/lib/server/modules/products/product.service";

const trustItems = [
  { icon: Banknote, label: "Clear launch pricing" },
  { icon: BadgeCheck, label: "Verified devices" },
  { icon: Truck, label: "Delivery support" },
  { icon: CalendarDays, label: "Flexible rental dates" },
  { icon: ShieldCheck, label: "Document review" }
];

export default async function HomePage() {
  const products = (await getPublicProducts()).filter(
    (product) => product.categorySlug === "laptops" && product.status === "ACTIVE"
  );

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <main>
        <HomeHeroCarousel />

        <section className="border-b bg-card">
          <div className="container-page grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-5">
            {trustItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-sm font-medium">
                <item.icon className="h-4 w-4 text-primary" aria-hidden />
                {item.label}
              </div>
            ))}
          </div>
        </section>

        <CategoryCarousel />

        <section className="container-page py-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-primary">Laptop rental Nigeria</p>
              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Launch laptop rental products</h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/laptop-rental-price">View pricing page</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        </section>

        <section className="border-y bg-card">
          <div className="container-page py-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-primary">How it works</p>
              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">A direct rental flow for busy teams</h2>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {[
                "Choose equipment and dates",
                "Submit guest checkout details",
                "Pay online or request bank transfer",
                "Admin verifies, delivers, and tracks return"
              ].map((step, index) => (
                <Card key={step}>
                  <CardContent className="p-5">
                    <span className="font-mono text-sm text-primary">0{index + 1}</span>
                    <h3 className="mt-3 font-semibold">{step}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="container-page grid gap-6 py-12 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-primary">SEO rental cluster</p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Built for laptop rental searches</h2>
            <p className="mt-3 text-muted-foreground">
              The site launches with commercial pages for Lagos rental, training, CBT exams, bulk laptop
              rental, rental pricing, and broader IT equipment rental in Nigeria.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["/laptop-rental-lagos", "Laptop rental Lagos"],
              ["/laptop-rental-for-training", "Training laptop rental"],
              ["/bulk-laptop-rental", "Bulk laptop rental"],
              ["/laptop-rental-for-cbt-exams", "CBT exam laptop rental"],
              ["/laptop-rental-price", "Laptop rental price"],
              ["/it-equipment-rental-nigeria", "IT equipment rental Nigeria"]
            ].map(([href, label]) => (
              <Link key={href} href={href} className="rounded-lg border bg-card p-4 font-medium hover:border-primary">
                {label}
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t bg-card">
          <div className="container-page flex flex-col justify-between gap-6 py-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold">Need 10+ laptops or a custom spec?</h2>
              <p className="mt-2 text-muted-foreground">
                Send quantity, dates, city, software needs, and preferred specifications for admin review.
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/contact">
                Send request
                <Building2 aria-hidden />
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
