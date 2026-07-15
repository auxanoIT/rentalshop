import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, UserRound } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { GuideArticleBody } from "@/components/seo/guide-article-body";
import { Button } from "@/components/ui/button";
import { guideArticles } from "@/lib/catalog";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { getGuideArticleFromSanity } from "@/lib/sanity/queries";

const fallbackBody = [
  "Start by confirming quantity, rental dates, delivery city, software requirements, and the specification level each participant needs. For business and training rentals, standardising specifications reduces setup friction.",
  "Use the calculator on product pages to estimate rental charges, then submit checkout details with the rental agreement accepted. Admin review covers documents, delivery, and return logistics."
];

const fallbackRelatedPages = [
  { href: "/equipment/laptops", label: "View laptops" },
  { href: "/bulk-laptop-rental", label: "Bulk rental page" }
];

export function generateStaticParams() {
  return guideArticles.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sanityGuide = await getGuideArticleFromSanity(slug);
  const guide = sanityGuide ?? guideArticles.find((item) => item.slug === slug);
  if (!guide) return {};

  return {
    ...buildMetadata({
      title: `${guide.title} | ITShop Equipment Leasing`,
      description: guide.excerpt,
      path: `/guides/${slug}`
    }),
    authors: [{ name: sanityGuide?.author?.trim() || "ITShop Team" }],
    keywords: sanityGuide?.primaryKeyword ? [sanityGuide.primaryKeyword] : undefined
  };
}

function formatPublishedDate(value?: string) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos"
  }).format(date);
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sanityGuide = await getGuideArticleFromSanity(slug);
  const guide = sanityGuide ?? guideArticles.find((item) => item.slug === slug);
  if (!guide) notFound();

  const hasRichBody = Boolean(sanityGuide?.body.length);
  const relatedPages = sanityGuide?.relatedPages.length ? sanityGuide.relatedPages : fallbackRelatedPages;
  const publishedDate = formatPublishedDate(sanityGuide?.publishedAt);
  const author = sanityGuide?.author?.trim() || "ITShop Team";

  return (
    <main className="min-h-screen bg-[#f4f8f5]">
      {sanityGuide?.faqs.length ? <JsonLd data={faqJsonLd(sanityGuide.faqs)} /> : null}

      <header className="relative overflow-hidden border-b bg-[#073d2d] text-white">
        <div className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-primary/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#8ce0b0]/15 blur-3xl" />
        <div className="container-page relative py-16 text-center md:py-24">
          <div className="mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              <BookOpen className="h-4 w-4 text-[#8ce0b0]" aria-hidden />
              ITShop rental guide
            </span>
            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
              {guide.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              {guide.excerpt}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/65">
              <span className="inline-flex items-center gap-2">
                <UserRound className="h-4 w-4 text-[#8ce0b0]" aria-hidden />
                Written by {author}
              </span>
              {publishedDate ? (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[#8ce0b0]" aria-hidden />
                  Published {publishedDate}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="container-page relative -mt-8 pb-16 md:-mt-10 md:pb-20">
        <article className="mx-auto max-w-4xl overflow-hidden rounded-3xl border bg-white shadow-[0_24px_70px_rgba(20,54,41,0.1)]">
          <div className="px-6 py-9 sm:px-10 sm:py-12 md:px-16 md:py-16">
            <div className="mx-auto max-w-3xl">
              {hasRichBody && sanityGuide ? (
                <GuideArticleBody value={sanityGuide.body} />
              ) : (
                <div className="grid gap-5">
                  {fallbackBody.map((paragraph) => (
                    <p key={paragraph} className="text-[1.0625rem] leading-8 text-[#465149]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {sanityGuide?.faqs.length ? (
              <section className="mx-auto mt-14 max-w-3xl border-t pt-12" aria-labelledby="guide-faq-heading">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Helpful answers</p>
                <h2 id="guide-faq-heading" className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  Frequently asked questions
                </h2>
                <div className="mt-7 overflow-hidden rounded-2xl border bg-[#fbfcfb]">
                  {sanityGuide.faqs.map((faq, index) => (
                    <details key={faq.question} className="group border-b last:border-b-0" open={index === 0}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 font-semibold marker:content-none sm:px-6 [&::-webkit-details-marker]:hidden">
                        <span>{faq.question}</span>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                          <CheckCircle2 className="h-4 w-4" aria-hidden />
                        </span>
                      </summary>
                      <p className="px-5 pb-6 text-sm leading-7 text-muted-foreground sm:px-6">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <footer className="mx-auto mt-14 max-w-3xl border-t pt-10">
              <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Continue planning your rental
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {relatedPages.map((link, index) => (
                  <Button key={link.href} asChild variant={index === 0 ? "default" : "outline"} size="lg">
                    <Link href={link.href}>
                      {link.label}
                      {index === 0 ? <ArrowRight aria-hidden /> : null}
                    </Link>
                  </Button>
                ))}
              </div>
            </footer>
          </div>
        </article>
      </div>
    </main>
  );
}
