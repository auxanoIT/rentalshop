"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { GA_MEASUREMENT_ID, salesPageLocation } from "@/lib/analytics";

export function SalesAnalytics() {
  const pathname = usePathname();
  const lastPage = useRef<string | null>(null);
  // Measure campaign landing pages and enquiry forms, excluding private pages.
  const isSalesPage = pathname === "/" || pathname === "/laptop-rental-lagos" || pathname === "/contact" || pathname === "/pre-owned" || pathname.startsWith("/pre-owned/");
  useEffect(() => {
    if (!isSalesPage || window.location.hostname !== "rent.itshop.ng") {
      lastPage.current = null;
      return;
    }
    window.dataLayer ??= [];
    const pageLocation = salesPageLocation(window.location.origin, pathname, window.location.search);
    if (!window.gtag) {
      // Use Google's standard arguments-object queue format for gtag.js.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = function () { window.dataLayer!.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", GA_MEASUREMENT_ID, {
        send_page_view: true,
        page_location: pageLocation,
        page_referrer: document.referrer ? new URL(document.referrer).origin : "",
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
      // The config command owns the initial view. Explicit events below are
      // only for later client-side navigation, with history measurement off.
      lastPage.current = pathname;
    }
    // Queue configuration before loading the external Google tag.
    if (!document.getElementById("itshop-ga-loader")) {
      const script = document.createElement("script");
      script.id = "itshop-ga-loader";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
    if (lastPage.current !== pathname) {
      lastPage.current = pathname;
      window.gtag("event", "page_view", {
        send_to: GA_MEASUREMENT_ID,
        page_location: pageLocation,
        page_title: document.title
      });
    }
    function contactClick(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const method = href.startsWith("https://wa.me/") ? "whatsapp" : href.startsWith("tel:") ? "phone" : null;
      if (method) window.gtag?.("event", "contact_click", {
        send_to: GA_MEASUREMENT_ID,
        contact_method: method,
        page_location: window.location.origin + pathname
      });
    }
    document.addEventListener("click", contactClick);
    return () => document.removeEventListener("click", contactClick);
  }, [isSalesPage, pathname]);
  return null;
}
