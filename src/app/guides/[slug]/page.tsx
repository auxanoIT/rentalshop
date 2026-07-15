import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, UserRound } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { GuideArticleBody } from "@/components/seo/guide-article-body";
import { Button } from "@/components/ui/button";
import { guideArticles } from "@/lib/catalog";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import { getGuideArticleFromSanity } from "@/lib/sanity/queries";

const fallbackGuideSections: Record<string, Array<{ title: string; paragraphs: string[] }>> = {
  "how-to-rent-laptops-for-training-in-nigeria": [
    {
      title: "Confirm the training requirement first",
      paragraphs: [
        "Write down the training dates, delivery city, participant count, software, internet needs, and the tasks learners will complete. This prevents paying for specifications the class does not need or discovering too late that the selected laptops cannot run the training software.",
        "Standardising the processor, memory, storage, and operating system across the class also makes setup and facilitation easier. Allow spare capacity for facilitators, replacements, and late additions."
      ]
    },
    {
      title: "Choose specifications around the workload",
      paragraphs: [
        "Core i5 laptops with 8GB RAM are generally suitable for browser-based learning, office applications, CBT practice, and basic digital-skills classes. Courses involving development tools, data work, design applications, or heavy multitasking may need 16GB RAM or a higher-performance processor.",
        "Share every required application before confirmation. The rental team can then review compatibility, installation responsibilities, administrator access, and any licensing requirements."
      ]
    },
    {
      title: "Plan delivery, setup, and collection",
      paragraphs: [
        "Keep a setup window before the first class for delivery checks, charging, connectivity tests, and seating allocation. For larger cohorts, label devices and record which participant receives each unit.",
        "Confirm the return date, collection window, accessories included, and the person responsible for handover. A clear equipment register reduces delays when the programme closes."
      ]
    },
    {
      title: "Complete checkout and admin review",
      paragraphs: [
        "Use the product page to compare available laptops and estimate the rental cost. Checkout records the quantity, dates, identity or organisation documents, delivery address, and payment details.",
        "Payment does not bypass operational review. ITShop confirms documents, stock, delivery, and the final handover plan before equipment is prepared."
      ]
    }
  ],
  "bulk-laptop-rental-checklist": [
    {
      title: "Order and specification checklist",
      paragraphs: [
        "Confirm the exact quantity, preferred laptop specification, acceptable alternatives, rental start and return dates, delivery address, and the purpose of the rental. State whether every user needs the same configuration.",
        "List required software, accounts, internet access, accessories, and administrator permissions. Identify any applications that need licences or installation before delivery."
      ]
    },
    {
      title: "Delivery and handover checklist",
      paragraphs: [
        "Nominate one person to receive the complete order and verify quantities, serial records, chargers, and visible condition. Provide venue access instructions, a working phone number, and a realistic delivery window.",
        "For training rooms and events, reserve time to test power, Wi-Fi, projectors, printers, or scanners before participants arrive."
      ]
    },
    {
      title: "Usage and support checklist",
      paragraphs: [
        "Keep an internal assignment list showing who has each laptop. Report faults promptly and avoid unapproved repairs, operating-system changes, or software that conflicts with the rental agreement.",
        "Save the private tracking link so the team can follow document approval, payment, delivery, rental dates, and return progress without creating customer accounts."
      ]
    },
    {
      title: "Return checklist",
      paragraphs: [
        "Before collection, gather every laptop and accessory, remove personal files, sign out of user accounts, and compare the equipment with the original handover list. Confirm the collection contact and make the equipment available at the agreed time.",
        "ITShop records the return and inspection before closing the rental. Any issue identified during inspection is handled against the agreed rental terms."
      ]
    }
  ]
};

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
      title: `${guide.title} | ITShop`,
      description: guide.excerpt,
      path: `/guides/${slug}`,
      openGraphType: "article",
      publishedTime: sanityGuide?.publishedAt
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
  const fallbackSections = fallbackGuideSections[slug] ?? [];
  const relatedPages = sanityGuide?.relatedPages.length ? sanityGuide.relatedPages : fallbackRelatedPages;
  const publishedDate = formatPublishedDate(sanityGuide?.publishedAt);
  const author = sanityGuide?.author?.trim() || "ITShop Team";

  return (
    <main className="min-h-screen bg-[#f4f8f5]">
      <JsonLd
        data={articleJsonLd({
          title: guide.title,
          description: guide.excerpt,
          path: `/guides/${slug}`,
          author,
          publishedAt: sanityGuide?.publishedAt,
          image: "/opengraph-image"
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
          { name: guide.title, href: `/guides/${slug}` }
        ])}
      />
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
                <div className="grid gap-10">
                  {fallbackSections.map((section) => (
                    <section key={section.title}>
                      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{section.title}</h2>
                      <div className="mt-4 grid gap-4">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph} className="text-[1.0625rem] leading-8 text-[#465149]">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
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
