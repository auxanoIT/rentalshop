import test from "node:test";
import assert from "node:assert/strict";
import { GA_MEASUREMENT_ID, salesPageLocation, trackPreOwnedLead, trackRentalLead } from "../src/lib/analytics";

test("sales page URLs retain Ads attribution and drop arbitrary customer query data", () => {
  assert.equal(salesPageLocation("https://rent.itshop.ng", "/pre-owned", "?gclid=Ads_123-test&email=buyer@example.com&name=Buyer&product=anything"), "https://rent.itshop.ng/pre-owned?gclid=Ads_123-test");
  assert.equal(salesPageLocation("https://rent.itshop.ng", "/pre-owned", "?gclid=buyer%40example.com"), "https://rent.itshop.ng/pre-owned");
});

test("lead tracking sends only the successful lead event and no customer data", () => {
  const calls: unknown[][] = [];
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", {configurable: true, value: {
    location: {origin: "https://rent.itshop.ng"},
    gtag: (...args: unknown[]) => calls.push(args)
  }});
  try {
    trackPreOwnedLead();
    assert.deepEqual(calls, [["event", "generate_lead", {
      send_to: GA_MEASUREMENT_ID,
      lead_source: "pre_owned_enquiry",
      page_location: "https://rent.itshop.ng/pre-owned/enquire",
      transport_type: "beacon"
    }]]);
    trackRentalLead();
    assert.deepEqual(calls[1], ["event", "generate_lead", {
      send_to: GA_MEASUREMENT_ID,
      lead_source: "rental_enquiry",
      page_location: "https://rent.itshop.ng/contact",
      transport_type: "beacon"
    }]);
    Object.defineProperty(globalThis, "window", {configurable: true, value: {
      gtag: () => { throw new Error("Blocked analytics"); }
    }});
    assert.doesNotThrow(trackPreOwnedLead);
    Object.defineProperty(globalThis, "window", {configurable: true, value: {}});
    assert.doesNotThrow(trackPreOwnedLead);
  } finally {
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else Reflect.deleteProperty(globalThis, "window");
  }
});
