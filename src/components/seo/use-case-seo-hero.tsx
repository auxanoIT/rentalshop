import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

type UseCaseSeoHeroProps = {
  h1: string;
  subtext: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta: string;
  secondaryCtaHref: string;
  image: string;
  imageAlt: string;
};

export function UseCaseSeoHero({
  h1,
  subtext,
  primaryCta,
  primaryCtaHref,
  secondaryCta,
  secondaryCtaHref,
  image,
  imageAlt,
}: UseCaseSeoHeroProps) {
  return (
    <section className="overflow-hidden border-b bg-[#f6fbf8]">
      <div className="container-page py-5 md:py-8">
        <article className="relative overflow-hidden rounded-lg border bg-card shadow-sm md:min-h-[520px]">
          <div className="relative min-h-[240px] bg-[#eaf7f0] md:absolute md:inset-0 md:min-h-0">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              quality={90}
              className="object-cover object-center"
              sizes="(min-width: 768px) 1180px, 100vw"
            />
          </div>
          <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,#fff_0%,rgba(255,255,255,0.98)_32%,rgba(255,255,255,0.92)_44%,rgba(255,255,255,0.72)_52%,rgba(255,255,255,0.38)_60%,transparent_70%)] md:block" />
          <div className="relative z-10 flex flex-col justify-center p-6 sm:p-8 md:min-h-[520px] md:max-w-[620px] lg:p-12">
            <h1 className="text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-6xl">
              {h1}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
              {subtext}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={primaryCtaHref}>
                  {primaryCta}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={secondaryCtaHref}>{secondaryCta}</Link>
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
