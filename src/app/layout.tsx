import type { Metadata, Viewport } from "next";

import "./globals.css";

import { AppShell } from "@/components/app-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "ITShop Equipment Leasing | IT Equipment Rental in Nigeria",
    description:
      "Rent laptops and IT equipment in Nigeria for training, exams, offices, events, and temporary teams.",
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
      <body className="min-h-screen antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
