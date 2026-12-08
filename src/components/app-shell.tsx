"use client";

import { usePathname } from "next/navigation";

import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { SiteLogo } from "@/components/site/site-logo";
import Link from "next/link";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  if (pathname === "/pre-owned/enquire") {
    return <Providers><div className="min-h-screen bg-[#f4f9f6]">
      <header className="border-b bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6"><Link href="/pre-owned" aria-label="ITshop pre-owned laptops"><SiteLogo showTagline={false} imageClassName="h-8 sm:h-10" /></Link><Link href="/pre-owned" className="text-sm font-semibold text-primary hover:underline">Back to laptops</Link></div></header>
      {children}
    </div></Providers>;
  }

  return (
    <Providers>
      <SiteHeader />
      {children}
      <SiteFooter />
    </Providers>
  );
}
