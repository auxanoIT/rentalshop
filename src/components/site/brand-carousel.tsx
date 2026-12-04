"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

const brands = [
  {
    name: "Dell",
    logo: "/images/brands/dell.webp",
    logoAlt: "Dell logo",
  },
  { name: "HP", logo: "/images/brands/hp.webp", logoAlt: "HP logo" },
  {
    name: "Lenovo",
    logo: "/images/brands/lenovo.webp",
    logoAlt: "Lenovo logo",
  },
  {
    name: "Apple",
    logo: "/images/brands/apple.webp",
    logoAlt: "Apple logo",
  },
  { name: "ASUS", logo: "/images/brands/asus.webp", logoAlt: "ASUS logo" },
  { name: "Acer", logo: "/images/brands/acer.webp", logoAlt: "Acer logo" },
  {
    name: "Samsung",
    logo: "/images/brands/samsung.webp",
    logoAlt: "Samsung logo",
  },
  {
    name: "Microsoft",
    logo: "/images/brands/microsoft.webp",
    logoAlt: "Microsoft logo",
  },
];

export function BrandCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const updateProgress = () => {
    const element = scrollRef.current;
    if (!element) return;

    const scrollableWidth = element.scrollWidth - element.clientWidth;
    setProgress(scrollableWidth > 0 ? element.scrollLeft / scrollableWidth : 1);
  };

  const scrollByBrand = (direction: "previous" | "next") => {
    const element = scrollRef.current;
    if (!element) return;

    const firstCard = element.querySelector<HTMLElement>("[data-brand-card]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 12 : 150;
    element.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    updateProgress();
    const element = scrollRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) updateProgress(); });
    observer.observe(element);
    element.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section className="bg-background">
      <div className="container-page pb-14 pt-8 md:pb-16">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Brands
          </h2>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-full bg-secondary"
              onClick={() => scrollByBrand("previous")}
              aria-label="Previous brands"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-full bg-secondary"
              onClick={() => scrollByBrand("next")}
              aria-label="Next brands"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-5 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {brands.map((brand) => (
            <div
              key={brand.name}
              data-brand-card
              className="grid min-w-[132px] snap-start gap-3 rounded-lg bg-muted px-4 py-5 text-center md:min-w-[150px]"
            >
              <div className="flex h-12 items-center justify-center">
                <Image
                  src={brand.logo}
                  alt={brand.logoAlt}
                  width={118}
                  height={58}
                  sizes="118px"
                  className="max-h-12 w-auto object-contain"
                />
              </div>
              <p className="text-sm font-medium">{brand.name}</p>
            </div>
          ))}
        </div>

        <div className="h-px bg-border">
          <div
            className="h-px bg-foreground transition-all duration-300"
            style={{ width: `${Math.max(18, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
