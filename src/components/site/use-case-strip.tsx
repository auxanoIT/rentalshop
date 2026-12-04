"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

const useCases = [
  {
    title: "For Businesses",
    copy: "Rent laptops and IT equipment for temporary staff, corporate projects, meetings, onboarding, and office expansion.",
    cta: "Explore Business Rentals",
    href: "/business-laptop-rental-nigeria",
    image: "/images/use-cases/businesses.webp",
    alt: "Nigerian business professionals using rental laptops in a modern office meeting",
  },
  {
    title: "For Training Centres",
    copy: "Get bulk laptops for bootcamps, workshops, digital skills training, software classes, and corporate learning programmes.",
    cta: "Rent for Training",
    href: "/laptop-rental-for-training-centres-nigeria",
    image: "/images/use-cases/training.webp",
    alt: "Training centre in Nigeria with participants using rental laptops during a digital skills bootcamp",
  },
  {
    title: "For Schools & Exams",
    copy: "Rent laptops for CBT exams, school projects, e-learning, digital assessments, university programmes, and academic events.",
    cta: "Rent for Exams",
    href: "/laptop-rental-for-schools-exams-nigeria",
    image: "/images/use-cases/schools.webp",
    alt: "Nigerian students taking CBT exams on rental laptops in a school exam hall",
  },
  {
    title: "For Events",
    copy: "Rent laptops, monitors, projectors, printers, scanners, and other event technology for conferences, seminars, exhibitions, and registrations.",
    cta: "Rent Event Tech",
    href: "/event-it-equipment-rental-nigeria",
    image: "/images/use-cases/events.webp",
    alt: "Professional conference event in Lagos Nigeria with registration desk using rental laptops",
  },
  {
    title: "For Remote Teams",
    copy: "Provide laptops and work devices for remote staff, temporary teams, freelancers, consultants, and field workers.",
    cta: "Equip Your Team",
    href: "/remote-team-laptop-rental-nigeria",
    image: "/images/use-cases/remote.webp",
    alt: "Nigerian remote worker using a rental laptop at a home office desk",
  },
  {
    title: "For Individuals",
    copy: "Rent a laptop for work, exams, interviews, freelance jobs, design, coding, travel, or urgent personal use.",
    cta: "Rent as an Individual",
    href: "/laptop-rental-for-individuals-nigeria",
    image: "/images/use-cases/individuals.webp",
    alt: "Young Nigerian freelancer using a rental laptop at a co-working space",
  },
  {
    title: "For NGOs & Institutions",
    copy: "Rent laptops and IT equipment for community projects, digital inclusion programmes, field research, training, and donor-funded activities.",
    cta: "Rent for Projects",
    href: "/it-equipment-rental-for-ngos-institutions-nigeria",
    image: "/images/use-cases/ngos.webp",
    alt: "NGO community training session in Nigeria with participants using rental laptops",
  },
];

export function UseCaseStrip() {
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

    const firstCard = element.querySelector<HTMLElement>("[data-usecase-card]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 16 : 320;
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
      <div className="container-page py-14">
        <div className="mb-2 text-center">
          <p className="text-sm font-semibold text-primary">Who we serve</p>
          <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl">
            Built for the People Who Need Tech to Work Without Delay
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            ITShop helps you rent reliable laptops and IT equipment across
            Nigeria without the cost of buying.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-12 w-12 rounded-full bg-muted"
            onClick={() => scrollByCard("previous")}
            aria-label="Previous use cases"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-12 w-12 rounded-full bg-muted"
            onClick={() => scrollByCard("next")}
            aria-label="Next use cases"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </Button>
        </div>

        <div
          ref={scrollRef}
          className="-mx-4 mt-4 flex snap-x gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {useCases.map((uc) => (
            <article
              key={uc.href}
              data-usecase-card
              className="group flex min-w-[280px] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md md:min-w-[300px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={uc.image}
                  alt={uc.alt}
                  fill
                  sizes="(max-width: 768px) 280px, 320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold">{uc.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {uc.copy}
                </p>
                <Link prefetch={false}
                  href={uc.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {uc.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="h-1 bg-border">
          <div
            className="h-full bg-foreground transition-all duration-300"
            style={{ width: `${Math.max(14, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
