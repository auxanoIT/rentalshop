import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { guideArticles } from "@/lib/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getPublishedGuideSummariesFromSanity } from "@/lib/sanity/queries";

export const metadata = buildMetadata({
  title: "Laptop and IT Equipment Rental Guides | ITShop",
  description:
    "Practical guides for planning laptop rentals, bulk equipment orders, training programmes, delivery, and returns in Nigeria.",
  path: "/guides"
});

export default async function GuidesPage() {
  const sanityGuides = await getPublishedGuideSummariesFromSanity();
  const guideMap = new Map(guideArticles.map((guide) => [guide.slug, guide]));

  for (const guide of sanityGuides) guideMap.set(guide.slug, guide);
  const guides = [...guideMap.values()];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Rental guides", href: "/guides" }
        ])}
      />
      <main>
        <header className="border-b bg-[#f1f7f3]">
          <div className="container-page py-14 text-center md:py-20">
            <p className="text-sm font-semibold text-primary">Rental resources</p>
            <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
              Laptop and IT equipment rental guides
            </h1>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
              Plan quantities, specifications, delivery, handover, and returns before your rental begins.
            </p>
          </div>
        </header>

        <section className="container-page py-12 md:py-16" aria-labelledby="guide-list-heading">
          <h2 id="guide-list-heading" className="text-2xl font-semibold">Browse practical rental guides</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {guides.map((guide) => (
              <article key={guide.slug} className="border bg-card p-6">
                <span className="grid h-10 w-10 place-items-center bg-secondary text-primary">
                  <BookOpen className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{guide.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{guide.excerpt}</p>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  Read guide
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
