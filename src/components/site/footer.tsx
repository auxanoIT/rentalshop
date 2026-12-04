import { MapPin } from "lucide-react";
import Link from "next/link";

import { SiteLogo } from "@/components/site/site-logo";

const footerSections = [
  {
    title: "Rentals",
    links: [
      { href: "/it-equipment-rental-nigeria", label: "IT equipment rental" },
      { href: "/equipment/laptops", label: "Laptop rental" },
      { href: "/laptop-rental-lagos", label: "Laptop rental Lagos" },
      { href: "/laptop-rental-price", label: "Laptop rental prices" },
      { href: "/bulk-laptop-rental", label: "Bulk rental" },
      {
        href: "/business-laptop-rental-nigeria",
        label: "Business laptop rental",
      },
      {
        href: "/laptop-rental-for-training-centres-nigeria",
        label: "Training centres",
      },
      {
        href: "/laptop-rental-for-schools-exams-nigeria",
        label: "Schools and exams",
      },
      { href: "/event-it-equipment-rental-nigeria", label: "Event IT rental" },
      { href: "/remote-team-laptop-rental-nigeria", label: "Remote teams" },
      { href: "/laptop-rental-for-individuals-nigeria", label: "Individuals" },
      {
        href: "/it-equipment-rental-for-ngos-institutions-nigeria",
        label: "NGOs and institutions",
      },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/pre-owned", label: "ITshop — Buy laptops" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/sustainability", label: "Sustainability" },
      { href: "/terms-and-conditions", label: "Terms and conditions" },
      { href: "/rental-agreement", label: "Rental agreement" },
      { href: "/delivery-return-policy", label: "Delivery and returns" },
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/guides", label: "Rental guides" },
      {
        href: "/guides/how-to-rent-laptops-for-training-in-nigeria",
        label: "Training rental guide",
      },
      {
        href: "/guides/bulk-laptop-rental-checklist",
        label: "Bulk rental checklist",
      },
      { href: "/faq", label: "FAQs" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer id="site-footer" className="border-t bg-card">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1.4fr_2fr]">
        <div>
          <Link prefetch={false} href="/" className="inline-flex">
            <SiteLogo imageClassName="h-12" />
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            Why spend more when you can rent? Save every kobo with our
            affordable IT equipment rental services for trainings, exams,
            offices, events, and short-term projects.
          </p>
          <address className="mt-5 flex max-w-md items-start gap-3 text-sm not-italic leading-6 text-muted-foreground">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              aria-hidden
            />
            <span>
              26A Adeshina Street, Off Oluwole Phillips, Obafemi Awolowo Way,
              Ikeja, Lagos, Nigeria.
            </span>
          </address>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {footerSections.map((section) => (
            <div key={section.title}>
              <p className="text-sm font-semibold">{section.title}</p>
              <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
                {section.links.map((link) => (
                  <Link prefetch={false}
                    key={link.href}
                    href={link.href}
                    className="hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t py-4">
        <div className="container-page flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} ITShop.ng. All rights reserved.
          </span>
          <span>rent.itshop.ng</span>
        </div>
      </div>
    </footer>
  );
}
