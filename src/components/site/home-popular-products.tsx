"use client";

import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { shopProducts, shopSpecs } from "@/lib/shop";
import { formatNaira } from "@/lib/utils";

const featuredProducts = shopProducts.filter((product, index, products) => products.findIndex(item => item.modelSlug === product.modelSlug) === index);

export function HomePopularProducts() {
  const scrollRef = useRef<HTMLDivElement>(null);
  function scroll(direction: number) {
    const element = scrollRef.current;
    if (!element) return;
    element.scrollBy({left: direction * ((element.querySelector<HTMLElement>("a")?.offsetWidth ?? 280) + 16), behavior: "smooth"});
  }
  return <section className="bg-background" aria-labelledby="pre-owned-heading">
    <div className="container-page py-12 md:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <h2 id="pre-owned-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">Pre-owned</h2>
          <p className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-primary sm:text-sm"><ShieldCheck className="h-5 w-5 shrink-0" aria-hidden />90-day warranty · Charger included</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous pre-owned laptops" onClick={()=>scroll(-1)} className="grid h-10 w-10 place-items-center rounded-full border bg-card hover:bg-secondary"><ChevronLeft className="h-5 w-5" aria-hidden /></button>
          <button type="button" aria-label="Next pre-owned laptops" onClick={()=>scroll(1)} className="grid h-10 w-10 place-items-center rounded-full border bg-card hover:bg-secondary"><ChevronRight className="h-5 w-5" aria-hidden /></button>
        </div>
      </div>
      <div ref={scrollRef} role="region" aria-label="Pre-owned laptops" tabIndex={0} className="-mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin]">
        {featuredProducts.map(product=><Link key={product.id} href={`/pre-owned/${product.id}`} prefetch={false} className="group flex w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border bg-card transition hover:border-primary md:w-[270px]">
          <div className="relative aspect-[4/3] bg-muted"><Image src={product.image.replace('/shop/', '/shop/thumbnails/')} alt={`${product.model} — model illustration`} fill loading="eager" unoptimized sizes="280px" className="object-contain p-3 transition duration-300 group-hover:scale-[1.03]" /></div>
          <div className="grid gap-2 p-4"><p className="text-xs font-medium text-primary">Pre-owned{product.touchscreen ? " · Touchscreen" : ""}</p><h3 className="text-base font-semibold">{product.model}</h3><p className="min-h-10 text-xs leading-5 text-muted-foreground">{shopSpecs(product).map(spec=>spec.value).join(" · ")}</p><p className="text-lg font-semibold">{formatNaira(product.price)}</p><p className="text-xs text-muted-foreground">Stock: {product.stockId}</p></div>
        </Link>)}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><Link href="/pre-owned" className="inline-flex h-10 items-center rounded-full bg-secondary px-5 text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground">See more pre-owned laptops</Link><p className="text-xs text-muted-foreground">Model illustrations. Confirm device condition and accessory exceptions with sales.</p></div>
    </div>
  </section>;
}
