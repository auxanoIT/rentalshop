"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { rentalCategoryCards } from "@/lib/rental-categories";

export function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const updateProgress = () => {
    const element = scrollRef.current;
    if (!element) return;

    const scrollableWidth = element.scrollWidth - element.clientWidth;
    setProgress(scrollableWidth > 0 ? element.scrollLeft / scrollableWidth : 1);
  };

  const scrollByCard = (direction: "previous" | "next") => {
    const element = scrollRef.current;
    if (!element) return;

    const firstCard = element.querySelector<HTMLElement>("[data-category-card]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 14 : 280;
    element.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth"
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
      <div className="container-page py-12">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-normal md:text-4xl">Categories</h2>
          <div className="hidden items-center gap-3 md:flex">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-14 w-14 rounded-full bg-muted"
              onClick={() => scrollByCard("previous")}
              aria-label="Previous categories"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-14 w-14 rounded-full bg-muted"
              onClick={() => scrollByCard("next")}
              aria-label="Next categories"
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {rentalCategoryCards.map((category, index) => (
            <Link prefetch={false}
              key={category.slug}
              href={category.href}
              data-category-card
              className="group grid min-w-[230px] snap-start overflow-hidden rounded-lg bg-muted transition hover:bg-secondary md:min-w-[278px]"
            >
              <div className="relative mx-auto mt-7 aspect-[4/3] w-[76%]">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 768px) 70vw, 260px"
                  className="object-contain transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex min-h-20 items-center justify-center px-5 text-center">
                <h3 className="text-xl font-semibold">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="h-1 bg-border">
          <div
            className="h-full bg-foreground transition-all duration-300"
            style={{ width: `${Math.max(18, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
