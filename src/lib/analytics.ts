// Public GA4 stream for ITshop. Never pass customer contact details to this module.
export const GA_MEASUREMENT_ID = "G-FPKNGXQHK4";

export function salesPageLocation(origin: string, pathname: string, search: string) {
  const location = new URL(pathname, origin);
  const query = new URLSearchParams(search);
  // Retain Ads attribution while excluding arbitrary query strings/form values.
  for (const key of ["gclid", "gbraid", "wbraid"]) {
    const value = query.get(key);
    if (value && /^[A-Za-z0-9_-]{1,512}$/.test(value)) location.searchParams.set(key, value);
  }
  return location.toString();
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackPreOwnedLead() {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "generate_lead", {
      send_to: GA_MEASUREMENT_ID,
      lead_source: "pre_owned_enquiry",
      page_location: window.location.origin + "/pre-owned/enquire",
      transport_type: "beacon"
    });
  } catch {
    // Measurement must never prevent an enquiry confirmation.
  }
}
