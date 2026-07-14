"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

type Step = {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
};

type HowItWorksStepsProps = {
  heading?: string;
  steps: Step[];
  ctaLabel?: string;
  ctaHref?: string;
};

const defaultImages = [
  "/images/how-it-works/step-choose-clean.webp",
  "/images/how-it-works/step-checkout-clean.webp",
  "/images/how-it-works/step-delivery-clean.webp",
  "/images/how-it-works/step-return-clean.webp",
];

export function HowItWorksSteps({
  heading = "Getting Started with ITShop",
  steps,
  ctaLabel = "Find out more",
  ctaHref = "/how-it-works",
}: HowItWorksStepsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(12);

  const scroll = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-step-card]");
    const cardWidth = card ? card.offsetWidth + 16 : 320;
    el.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const updateProgress = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setProgress(100);
        return;
      }
      const nextProgress = 12 + (el.scrollLeft / maxScroll) * 88;
      setProgress(Math.min(100, Math.max(12, nextProgress)));
    };

    updateProgress();
    el.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      el.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [steps.length]);

  return (
    <section className="bg-background">
      <div className="container-page py-14">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {heading}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("prev")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition hover:bg-primary hover:text-primary-foreground"
              aria-label="Previous step"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scroll("next")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition hover:bg-primary hover:text-primary-foreground"
              aria-label="Next step"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="-mx-4 mt-6 flex snap-x gap-4 overflow-x-auto px-4 pb-4 scrollbar-none scroll-smooth [&::-webkit-scrollbar]:hidden"
        >
          {steps.map((step, index) => (
            <article
              key={step.title}
              data-step-card
              className="relative flex min-h-[500px] w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border bg-card shadow-sm md:w-[320px]"
            >
              <div className="relative z-10 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>

              <div className="relative mt-3 min-h-[310px] flex-1 overflow-hidden">
                <Image
                  src={step.image ?? defaultImages[index % defaultImages.length]}
                  alt={
                    step.imageAlt ??
                    `${step.title} step in the ITShop rental process`
                  }
                  fill
                  sizes="(max-width: 768px) 280px, 320px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-card to-transparent" />
                {step.badge ? (
                  <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                    {step.badge}
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-2 h-px w-full bg-border">
          <div
            className="h-px bg-foreground transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-5">
          <Button asChild size="lg" className="rounded-full">
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
