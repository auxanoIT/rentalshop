"use client";

import { usePathname } from "next/navigation";

import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  return (
    <Providers>
      <SiteHeader />
      {children}
      <SiteFooter />
    </Providers>
  );
}
