"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

const heroSlides = [
  {
    eyebrow: "Laptop rental Nigeria",
    title: "Rent Laptops Without Stress",
    body:
      "Get reliable laptops for trainings, exams, conferences, and corporate projects - ready when you need them.",
    cta: "Rent a Laptop",
    href: "/equipment/laptops",
    image: "/images/hero/rent-laptops-training.webp",
    alt: "African trainer leading a laptop-based training session"
  },
  {
    eyebrow: "Delivery support",
    title: "Delivered When You Need It",
    body: "Choose your device, select your rental period, and let ITShop handle the delivery.",
    cta: "Start Your Rental",
    href: "/equipment/laptops",
    image: "/images/hero/delivered-when-needed.webp",
    alt: "African delivery coordinator handing laptop rental boxes to an office team"
  },
  {
    eyebrow: "Custom specifications",
    title: "Power for Heavy Work",
    body:
      "Need stronger specs for design, coding, business tasks, or team projects? Request the right laptop for the job.",
    cta: "Request Special Specs",
    href: "/equipment/laptops/special-laptop-specification-request",
    image: "/images/hero/power-heavy-work-v3.png",
    alt: "African software and design professionals using high-performance laptops"
  }
];

export function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const controls = useMemo(
    () => ({
      previous: () => setActiveIndex((index) => (index === 0 ? heroSlides.length - 1 : index - 1)),
      next: () => setActiveIndex((index) => (index + 1) % heroSlides.length)
    }),
    []
  );

  useEffect(() => {
    const interval = window.setInterval(controls.next, 6500);
    return () => window.clearInterval(interval);
  }, [controls]);

  return (
    <section className="overflow-hidden border-b bg-[#f6fbf8]">
      <div className="container-page pt-5 md:pt-8">
        <div className="relative">
          <div className="overflow-hidden rounded-lg">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {heroSlides.map((slide, index) => (
                <article
                  key={slide.title}
                  className="relative min-w-full overflow-hidden rounded-lg border bg-card shadow-sm md:min-h-[520px]"
                  aria-hidden={activeIndex !== index}
                >
                  <div className="relative min-h-[230px] bg-[#eaf7f0] md:absolute md:inset-0 md:min-h-0">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      quality={90}
                      className="object-cover object-center md:object-cover"
                      sizes="(min-width: 768px) 1180px, 100vw"
                    />
                  </div>
                  <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,#fff_0%,rgba(255,255,255,0.96)_32%,rgba(255,255,255,0.68)_43%,transparent_58%)] md:block" />
                  <div className="relative z-10 flex flex-col justify-center p-6 sm:p-8 md:min-h-[520px] md:max-w-[560px] lg:p-12">
                    {index === 0 ? (
                      <h1 className="max-w-xl text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl">
                        {slide.title}
                      </h1>
                    ) : (
                      <h2 className="max-w-xl text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl">
                        {slide.title}
                      </h2>
                    )}
                    <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
                      {slide.body}
                    </p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <Button asChild size="lg">
                        <Link href={slide.href}>
                          {slide.cta}
                          <ArrowRight aria-hidden />
                        </Link>
                      </Button>
                      <Button asChild size="lg" variant="outline">
                        <Link href="/bulk-laptop-rental">Bulk rental</Link>
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div
            className="absolute left-1/2 top-[198px] z-20 flex -translate-x-1/2 gap-2 rounded-full bg-white/70 px-3 py-2 shadow-sm backdrop-blur md:bottom-5 md:top-auto"
            aria-label="Hero slides"
          >
            {heroSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeIndex === index ? "w-8 bg-primary" : "w-2.5 bg-white ring-1 ring-primary/30"
                }`}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-current={activeIndex === index}
              />
            ))}
          </div>

          <div className="pointer-events-none absolute -left-4 -right-4 top-[115px] z-20 flex -translate-y-1/2 items-center justify-between md:top-1/2">
            <button
              type="button"
              onClick={controls.previous}
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border bg-card shadow-sm hover:border-primary"
              aria-label="Previous hero slide"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={controls.next}
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border bg-card shadow-sm hover:border-primary"
              aria-label="Next hero slide"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
