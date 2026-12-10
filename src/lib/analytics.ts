// Public GA4 stream for ITshop. Never pass customer contact details to this module.
export const GA_MEASUREMENT_ID = "G-FPKNGXQHK4";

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
