import Link from "next/link";
import Image from "next/image";
import { Plug, ShieldCheck } from "lucide-react";
import { ShopCatalogue } from "@/components/shop/shop-catalogue";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({title: "Pre-owned Laptops for Sale | ITshop", description: "Compare pre-owned Dell, HP, Lenovo and Apple laptops, prices and individual condition. 90-day warranty and charger included; confirm device exceptions with sales.", path: "/pre-owned"});

export default function PreOwnedPage() {
  return <main>
    <section className="border-b bg-[#f6fbf8]">
      <div className="container-page pb-8 pt-6 md:pb-12 md:pt-8">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground"><Link href="/" className="hover:text-primary">Home</Link><span className="mx-2" aria-hidden>/</span><span aria-current="page" className="font-medium text-primary">Pre-owned</span></nav>
        <div className="grid items-center gap-6 pt-8 md:grid-cols-[1fr_1.15fr] md:gap-4 md:pt-5">
          <div className="relative z-10 py-3 md:py-10">
            <h1 className="text-[clamp(2.5rem,4.6vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.045em]">Great laptops.<br /><span className="text-primary">Smarter prices.</span></h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground md:mt-6 md:text-lg md:leading-8">Pre-owned laptops for work, study and everyday life. Compare specs, prices and the condition of each device.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 text-sm font-medium md:mt-8 md:text-base">
              <span className="flex items-center gap-2"><ShieldCheck className="h-6 w-6 text-primary" aria-hidden />90-day warranty</span>
              <span className="flex items-center gap-2 sm:border-l sm:pl-5"><Plug className="h-6 w-6 text-primary" aria-hidden />Charger included</span>
            </div>
          </div>
          <div className="relative isolate mx-auto w-full max-w-2xl">
            <div className="absolute inset-x-[13%] top-[2%] -z-10 aspect-square rounded-full border border-[#acc5ac]" aria-hidden />
            <div className="relative aspect-[3/2] overflow-hidden"><Image src="/images/hero/pre-owned-laptops.webp" alt="Three business laptops with green screens arranged on a sage display platform" fill priority sizes="(max-width: 768px) 100vw, 650px" className="object-contain mix-blend-multiply" /></div>
            <p className="relative mx-auto -mt-3 w-fit rounded-full border border-white/80 bg-white/90 px-5 py-2 text-sm font-semibold text-[#075b37] md:-mt-6">Dell · HP · Lenovo · Apple</p>
          </div>
        </div>
      </div>
    </section>
    <ShopCatalogue />
  </main>;
}
