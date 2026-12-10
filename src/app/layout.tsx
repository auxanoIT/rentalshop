import type { Metadata, Viewport } from "next";
import { ChatWidget } from "@/components/site/chat-widget";
import { SalesAnalytics } from "@/components/site/sales-analytics";

import "./globals.css";

import { AppShell } from "@/components/app-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Laptop Computer Rentals in Nigeria | cheap cost Only",
    description:
      "Laptop and IT equipment rental in Nigeria for offices, training, CBT exams, events, gaming, and temporary teams. Clear pricing and flexible terms.",
    path: "/"
  }),
  icons: {
    icon: [{ url: "/favicon_of_itshop.svg", type: "image/svg+xml" }],
    shortcut: "/favicon_of_itshop.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#087443"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://embed.tawk.to" />
      </head>
      <body className="min-h-screen antialiased">
        <AppShell>{children}</AppShell>
        <ChatWidget />
        <SalesAnalytics />
      </body>
    </html>
  );
}
