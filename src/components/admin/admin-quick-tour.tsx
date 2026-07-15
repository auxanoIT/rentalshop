"use client";

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  LayoutDashboard,
  PackageSearch,
  ShieldCheck,
  Truck,
  X
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const tourSteps = [
  {
    icon: LayoutDashboard,
    eyebrow: "Welcome",
    title: "Your rental operation at a glance",
    description:
      "The dashboard brings orders, active rentals, inventory, documents, returns, and revenue into one clear starting point.",
    points: ["Review urgent counts first", "Use the navigation to open detailed records"]
  },
  {
    icon: PackageSearch,
    eyebrow: "Build your catalogue",
    title: "Manage products, pricing, and stock",
    description:
      "Products and Categories control what customers see. Pricing holds rental rules, while Inventory shows what is available or already rented.",
    points: ["Add images and specifications under Products", "Keep available quantities accurate in Inventory"]
  },
  {
    icon: ClipboardCheck,
    eyebrow: "Process orders",
    title: "Move every request through one workflow",
    description:
      "Orders are the operational centre. Open an order to review customer details, equipment, dates, payment state, verification, and status updates.",
    points: ["Check new and pending orders regularly", "Use Enquiries and Requests for pre-order conversations"]
  },
  {
    icon: ShieldCheck,
    eyebrow: "Verify safely",
    title: "Review documents and payments before release",
    description:
      "Documents keeps identity files organised, while Payments helps confirm that an order is financially ready before equipment leaves your control.",
    points: ["Resolve pending documents", "Confirm payment status before delivery"]
  },
  {
    icon: Truck,
    eyebrow: "Complete fulfilment",
    title: "Coordinate delivery, return, and closure",
    description:
      "Deliveries tracks the handover. Returns records what came back, inspection results, and any action required before an order is closed.",
    points: ["Record delivery timing and status", "Inspect returned equipment before closure"]
  },
  {
    icon: CheckCircle2,
    eyebrow: "You are ready",
    title: "Start with the items that need attention",
    description:
      "Use the dashboard each day, then move from orders to verification, delivery, and returns. You can replay this tour anytime from the top bar.",
    points: ["Review Settings before launch", "Use the storefront link to check the customer experience"]
  }
];

export function AdminQuickTour({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = tourSteps[stepIndex];

  if (!open) return null;

  function closeTour() {
    setStepIndex(0);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#071b14]/70 p-4 backdrop-blur-sm" role="presentation">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-tour-title"
        className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.3)]"
      >
        <button
          type="button"
          onClick={closeTour}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-muted-foreground transition hover:bg-black/10 hover:text-foreground"
          aria-label="Close admin tour"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <div className="bg-[linear-gradient(135deg,#073d2d_0%,#087443_100%)] px-6 py-7 text-white sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
            <span>Quick tour</span>
            <span aria-hidden>•</span>
            <span>
              {stepIndex + 1} of {tourSteps.length}
            </span>
          </div>
          <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <step.icon className="h-6 w-6 text-[#a7edc3]" aria-hidden />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#a7edc3]">{step.eyebrow}</p>
          <h2 id="admin-tour-title" className="mt-2 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">
            {step.title}
          </h2>
        </div>

        <div className="px-6 py-7 sm:px-8">
          <p className="leading-7 text-muted-foreground">{step.description}</p>
          <div className="mt-6 grid gap-3">
            {step.points.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-xl bg-[#f4f8f5] px-4 py-3 text-sm leading-6">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex gap-1.5" aria-label="Tour progress">
            {tourSteps.map((tourStep, index) => (
              <span
                key={tourStep.title}
                className={`h-1.5 flex-1 rounded-full transition ${index <= stepIndex ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>

          <div className="mt-7 flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={closeTour} className="px-2 text-sm font-medium text-muted-foreground hover:text-foreground">
              Skip tour
            </button>
            <div className="flex gap-2">
              {stepIndex > 0 ? (
                <Button type="button" variant="outline" onClick={() => setStepIndex((index) => index - 1)}>
                  <ChevronLeft aria-hidden />
                  Previous
                </Button>
              ) : null}
              {stepIndex < tourSteps.length - 1 ? (
                <Button type="button" onClick={() => setStepIndex((index) => index + 1)}>
                  Next
                  <ChevronRight aria-hidden />
                </Button>
              ) : (
                <Button type="button" onClick={closeTour}>
                  Finish tour
                  <CheckCircle2 aria-hidden />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
