"use client";

import {
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Grid2X2,
  MapPin,
  PackageCheck,
  Pause,
  Play,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type ClusterSeoHeroProps = {
  currentSlug: string;
};

type HeroSlide = {
  slug: string;
  href: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  highlight: string;
  body: string;
  cta: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  visual: "devices" | "price" | "bulk";
};

const clusterLinks = [
  { href: "/laptop-rental-lagos", label: "Lagos" },
  { href: "/laptop-rental-price", label: "Prices" },
  { href: "/bulk-laptop-rental", label: "Bulk rental" },
];

const heroSlides: HeroSlide[] = [
  {
    slug: "laptop-rental-lagos",
    href: "/laptop-rental-lagos",
    navLabel: "Laptop rental Lagos",
    eyebrow: "Lagos laptop rental",
    title: "Reliable devices for you to",
    highlight: "Get on with your day",
    body: "Rent clean, business-ready laptops and IT equipment for offices, training, exams, and short projects across Lagos.",
    cta: "View laptops & devices",
    image: "/images/how-it-works/step-choose-clean.webp",
    imageAlt: "Nigerian professional holding a laptop for rental work",
    secondaryImage: "/images/categories/printer.webp",
    secondaryImageAlt: "Office printer available for IT equipment rental",
    visual: "devices",
  },
  {
    slug: "laptop-rental-price",
    href: "/laptop-rental-price",
    navLabel: "Laptop rental prices",
    eyebrow: "Transparent rental pricing",
    title: "We help you save every KOBO",
    highlight: "So that your business can thrive",
    body: "See daily, weekly, monthly, and bulk laptop rental pricing before checkout. Delivery and deposit are confirmed clearly.",
    cta: "Check rental prices",
    image: "/images/how-it-works/hero-rental-flow.webp",
    imageAlt: "Laptop showing an ITShop rental estimate and checkout flow",
    secondaryImage: "/images/categories/computers.webp",
    secondaryImageAlt: "Business laptop category for rental pricing",
    visual: "price",
  },
  {
    slug: "bulk-laptop-rental",
    href: "/bulk-laptop-rental",
    navLabel: "Bulk laptop rental",
    eyebrow: "Bulk laptop rental",
    title: "Make your team smile",
    highlight: "with smart laptops",
    body: "Rent laptops in Bulk for training, onboarding, events, school projects, and temporary teams.",
    cta: "Rent now",
    image: "/images/use-cases/training.webp",
    imageAlt: "Nigerian training team using rented laptops",
    secondaryImage: "/images/how-it-works/step-delivery-clean.webp",
    secondaryImageAlt: "ITShop delivery support handing over rental laptops",
    visual: "bulk",
  },
];

const trustItems = [
  { icon: BadgeCheck, label: "No account needed" },
  { icon: MapPin, label: "Track your renting" },
  { icon: CreditCard, label: "Secure payment" },
  { icon: PackageCheck, label: "Get your clean laptop" },
];

function GreenPattern() {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(6,117,67,0.08)_0_8%,transparent_8%_28%,rgba(6,117,67,0.055)_28%_37%,transparent_37%_100%)]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(120deg, transparent 0 45%, rgba(6,117,67,0.05) 45% 46%, transparent 46% 100%), linear-gradient(60deg, transparent 0 54%, rgba(6,117,67,0.04) 54% 55%, transparent 55% 100%)",
          backgroundSize: "170px 170px",
        }}
      />
    </>
  );
}

function DesktopVisual({ slide }: { slide: HeroSlide }) {
  if (slide.visual === "price") {
    return (
      <div className="relative h-full min-h-[320px]">
        <div className="absolute bottom-0 right-0 h-[72%] w-[82%] rounded-t-2xl bg-[#e8d8c4]" />
        <div className="absolute bottom-[19%] right-[5%] h-[62%] w-[70%]">
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority
            sizes="52vw"
            className="object-contain object-bottom drop-shadow-2xl"
          />
        </div>
        <div className="absolute right-[6%] top-[10%] h-16 w-16 rounded-full bg-[#ffd24a]/80 blur-sm" />
      </div>
    );
  }

  if (slide.visual === "bulk") {
    return (
      <div className="relative h-full min-h-[320px]">
        <div className="absolute inset-y-0 right-0 w-[72%] bg-gradient-to-l from-white via-white/85 to-transparent" />
        <div className="absolute bottom-0 right-0 h-[90%] w-[78%]">
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority
            sizes="50vw"
            className="object-cover object-center [mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_100%)]"
          />
        </div>
        <div className="absolute bottom-8 right-[7%] h-32 w-44 rounded-lg bg-white/85 p-2 shadow-xl">
          <Image
            src="/images/categories/computers.webp"
            alt="Laptop devices ready for bulk rental"
            fill
            sizes="180px"
            className="object-contain p-3"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[320px]">
      <div className="absolute bottom-0 left-[4%] h-[58%] w-[36%]">
        {slide.secondaryImage ? (
          <Image
            src={slide.secondaryImage}
            alt={slide.secondaryImageAlt ?? ""}
            fill
            sizes="22vw"
            className="object-contain object-bottom drop-shadow-xl"
          />
        ) : null}
      </div>
      <div className="absolute bottom-0 left-[28%] h-[82%] w-[34%]">
        <Image
          src={slide.image}
          alt={slide.imageAlt}
          fill
          priority
          sizes="26vw"
          className="object-contain object-bottom drop-shadow-2xl"
        />
      </div>
      <div className="absolute bottom-2 right-[4%] h-[46%] w-[34%]">
        <Image
          src="/images/categories/tv-projector.webp"
          alt="Projector and laptop equipment available for rental"
          fill
          sizes="24vw"
          className="object-contain object-bottom drop-shadow-xl"
        />
      </div>
    </div>
  );
}

function MobileVisual({ slide }: { slide: HeroSlide }) {
  return (
    <div className="relative mx-auto mt-5 aspect-[4/3] w-full max-w-sm overflow-hidden rounded-lg bg-white/70">
      <Image
        src={slide.image}
        alt={slide.imageAlt}
        fill
        priority
        sizes="90vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/85 to-transparent" />
    </div>
  );
}

export function ClusterSeoHero({ currentSlug }: ClusterSeoHeroProps) {
  const orderedSlides = useMemo(() => {
    const current = heroSlides.find((slide) => slide.slug === currentSlug);
    return current
      ? [current, ...heroSlides.filter((slide) => slide.slug !== currentSlug)]
      : heroSlides;
  }, [currentSlug]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeSlide = orderedSlides[activeIndex] ?? orderedSlides[0];

  useEffect(() => {
    if (paused || orderedSlides.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % orderedSlides.length);
    }, 9500);

    return () => window.clearInterval(timer);
  }, [orderedSlides.length, paused]);

  function move(direction: "previous" | "next") {
    setActiveIndex((index) =>
      direction === "next"
        ? (index + 1) % orderedSlides.length
        : (index - 1 + orderedSlides.length) % orderedSlides.length,
    );
  }

  return (
    <section className="border-b bg-background">
      <div className="border-b bg-white">
        <div className="container-page flex gap-3 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border bg-white px-5 py-3 text-sm font-semibold"
          >
            <Grid2X2 className="h-4 w-4" aria-hidden />
            Rentals
          </button>
          {clusterLinks.map((link) => {
            const active = link.href === `/${currentSlug}`;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "inline-flex shrink-0 items-center rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-secondary hover:text-primary",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-white text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden border-y bg-white">
        <GreenPattern />

        <div className="relative hidden lg:block" aria-live="polite">
          <article
            key={activeSlide.slug}
            className="mx-auto grid aspect-[1800/620] max-h-[620px] max-w-[1800px] animate-[seoHeroFade_900ms_ease-out] grid-cols-[0.9fr_1.25fr] items-stretch gap-8 px-8 py-8 lg:px-16 xl:px-24"
          >
            <div className="relative z-10 flex flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                {activeSlide.eyebrow}
              </p>
              <h2 className="mt-3 max-w-xl text-2xl font-black leading-[0.99] text-foreground lg:text-3xl xl:text-4xl">
                {activeSlide.title}
                <span className="block text-primary">
                  {activeSlide.highlight}
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-lg font-medium leading-6 text-foreground xl:text-xl xl:leading-7">
                {activeSlide.body}
              </p>
              <Link
                href={activeSlide.href}
                className="mt-5 inline-flex w-fit items-center rounded-md bg-primary px-7 py-3.5 text-lg font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 xl:mt-7 xl:px-8 xl:py-4 xl:text-xl"
              >
                {activeSlide.cta}
              </Link>
            </div>

            <DesktopVisual slide={activeSlide} />
          </article>
        </div>

        <div className="relative lg:hidden" aria-live="polite">
          <article
            key={activeSlide.slug}
            className="block animate-[seoHeroFade_900ms_ease-out] px-5 py-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {activeSlide.eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-black leading-[1.02] text-foreground">
              {activeSlide.title}
              <span className="block text-primary">
                {activeSlide.highlight}
              </span>
            </h2>
            <p className="mt-4 text-base font-medium leading-7 text-foreground">
              {activeSlide.body}
            </p>
            <MobileVisual slide={activeSlide} />
            <Link
              href={activeSlide.href}
              className="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-base font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              {activeSlide.cta}
            </Link>
          </article>
        </div>

        <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2">
          <div className="mr-2 hidden items-center gap-1 sm:flex" aria-hidden>
            {orderedSlides.map((slide, index) => (
              <span
                key={slide.slug}
                className={cn(
                  "h-2.5 w-2.5 rounded-full bg-white shadow-sm",
                  index === activeIndex ? "ring-2 ring-primary" : "",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => move("previous")}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-foreground shadow-sm transition hover:bg-secondary"
            aria-label="Previous SEO banner"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => move("next")}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground bg-white text-foreground shadow-sm transition hover:bg-secondary"
            aria-label="Next SEO banner"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-foreground shadow-sm transition hover:bg-secondary"
            aria-label={paused ? "Play SEO banner" : "Pause SEO banner"}
          >
            {paused ? (
              <Play className="h-4 w-4" aria-hidden />
            ) : (
              <Pause className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <div className="border-t bg-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-sm font-semibold"
              >
                <item.icon className="h-5 w-5 text-primary" aria-hidden />
                {item.label}
              </div>
            ))}
          </div>
          <div className="hidden items-center gap-2 text-sm font-semibold text-muted-foreground lg:flex">
            <Truck className="h-5 w-5 text-primary" aria-hidden />
            Delivery support
            <CalendarDays className="ml-3 h-5 w-5 text-primary" aria-hidden />
            Flexible rental dates
          </div>
        </div>
      </div>
    </section>
  );
}
