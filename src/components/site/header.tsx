import { Menu, Phone, ShoppingCart } from "lucide-react";
import Link from "next/link";

import { HeaderSearch } from "@/components/site/header-search";
import { SiteLogo } from "@/components/site/site-logo";
import { Button } from "@/components/ui/button";
import { launchProducts } from "@/lib/catalog";
import { rentalCategoryCards } from "@/lib/rental-categories";

const navItems = [
  { href: "/pre-owned", label: "ITshop — Buy laptops" },
  { href: "/equipment/laptops", label: "Laptops" },
  { href: "/laptop-rental-lagos", label: "Lagos" },
  { href: "/bulk-laptop-rental", label: "Bulk rental" },
  { href: "/laptop-rental-price", label: "Prices" },
  { href: "/faq", label: "FAQ" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container-page flex min-h-[92px] flex-wrap items-center justify-between gap-4 py-3 xl:flex-nowrap">
        <Link prefetch={false} href="/" className="flex shrink-0 items-center">
          <SiteLogo imageClassName="h-12" />
        </Link>

        <a
          href="tel:+2348179793275"
          className="hidden shrink-0 items-center gap-3 text-sm font-medium xl:flex"
        >
          <Phone className="h-8 w-8" aria-hidden />
          <span className="leading-tight">
            <span className="block text-xs text-muted-foreground">Contact us 24/7</span>
            <span className="block text-base font-semibold">+234 817 979 3275</span>
          </span>
        </a>

        <div className="order-3 min-w-0 w-full xl:order-none xl:flex xl:flex-1 xl:justify-center">
          <HeaderSearch products={launchProducts} categories={rentalCategoryCards} />
        </div>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <Button asChild variant="outline">
            <Link prefetch={false} href="/pre-owned">ITshop</Link>
          </Button>
          <Button asChild variant="outline">
            <Link prefetch={false} href="/how-it-works">How it works</Link>
          </Button>
          <Button asChild variant="outline">
            <Link prefetch={false} href="/cart">
              <ShoppingCart aria-hidden />
              Cart
            </Link>
          </Button>
          <Button asChild>
            <Link prefetch={false} href="/checkout">Checkout</Link>
          </Button>
        </div>

        <details className="group relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border bg-card">
            <Menu className="h-5 w-5" aria-hidden />
            <span className="sr-only">Open menu</span>
          </summary>
          <div className="absolute right-0 mt-3 w-72 rounded-lg border bg-card p-3 shadow-lg">
            <div className="grid gap-1">
              {navItems.map((item) => (
                <Link prefetch={false} key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm hover:bg-muted">
                  {item.label}
                </Link>
              ))}
              <Link prefetch={false} href="/how-it-works" className="rounded-md px-3 py-2 text-sm hover:bg-muted">
                How it works
              </Link>
              <Link prefetch={false} href="/cart" className="rounded-md px-3 py-2 text-sm hover:bg-muted">
                Cart
              </Link>
              <Link prefetch={false} href="/checkout" className="rounded-md px-3 py-2 text-sm hover:bg-muted">
                Checkout
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
