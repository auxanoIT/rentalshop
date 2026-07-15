"use client";

import { CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

const tourSteps = [
  {
    target: "dashboard",
    title: "Dashboard",
    description: "Your daily starting point for orders, active rentals, inventory, pending documents, returns, and revenue."
  },
  {
    target: "products",
    title: "Products",
    description: "Create and update rental equipment, specifications, images, availability, and customer-facing product information."
  },
  {
    target: "categories",
    title: "Categories",
    description: "Organise products into the equipment groups customers browse on the storefront."
  },
  {
    target: "pricing-rules",
    title: "Pricing rules",
    description: "Control rental pricing logic, durations, quantity rules, discounts, and other price calculations."
  },
  {
    target: "inventory",
    title: "Inventory",
    description: "See what is available, rented, or unavailable and keep equipment quantities accurate."
  },
  {
    target: "orders",
    title: "Orders",
    description: "Review customer orders, rental dates, items, payment state, verification, and the complete order workflow."
  },
  {
    target: "enquiries",
    title: "Enquiries",
    description: "Respond to questions and early customer conversations before they become confirmed rental orders."
  },
  {
    target: "special-requests",
    title: "Special requests",
    description: "Handle bulk quantities, unusual specifications, and equipment needs that are not covered by standard products."
  },
  {
    target: "deliveries",
    title: "Deliveries",
    description: "Coordinate dispatch dates, locations, handovers, and delivery status for approved orders."
  },
  {
    target: "returns",
    title: "Returns",
    description: "Record returned equipment, inspection results, damage notes, and final order closure."
  },
  {
    target: "customers",
    title: "Customers",
    description: "View the individuals, businesses, and institutions connected to rental orders and enquiries."
  },
  {
    target: "documents",
    title: "Documents",
    description: "Review verification files securely before equipment is approved for release."
  },
  {
    target: "payments",
    title: "Payments",
    description: "Confirm transaction status, references, amounts, and the financial readiness of each order."
  },
  {
    target: "settings",
    title: "Settings",
    description: "Manage the operational defaults and configuration used across the rental platform."
  }
];

type TargetRect = {
  top: number;
  left: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
};

function findVisibleTarget(target: string) {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(`[data-admin-tour="${target}"]`));
  return candidates.find((element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
}

export function AdminQuickTour({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const popoverRef = useRef<HTMLElement>(null);
  const step = tourSteps[stepIndex];

  useEffect(() => {
    if (!open) return;

    const element = findVisibleTarget(step.target);
    if (!element) {
      setTargetRect(null);
      return;
    }

    element.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });

    const updatePosition = () => {
      const activeElement = findVisibleTarget(step.target);
      if (!activeElement) return;
      const rect = activeElement.getBoundingClientRect();
      setTargetRect({
        top: rect.top,
        left: rect.left,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height
      });
    };

    const timer = window.setTimeout(updatePosition, 280);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, step.target]);

  if (!open || !targetRect) return null;

  function closeTour() {
    setStepIndex(0);
    onClose();
  }

  const viewportWidth = typeof window === "undefined" ? 1280 : window.innerWidth;
  const viewportHeight = typeof window === "undefined" ? 800 : window.innerHeight;
  const popoverWidth = Math.min(380, viewportWidth - 32);
  const estimatedPopoverHeight = popoverRef.current?.offsetHeight ?? 330;
  const roomOnRight = viewportWidth - targetRect.right;
  const roomBelow = viewportHeight - targetRect.bottom;
  const popoverLeft =
    roomOnRight >= popoverWidth + 28
      ? targetRect.right + 18
      : Math.max(16, Math.min(targetRect.left, viewportWidth - popoverWidth - 16));
  const popoverTop =
    roomOnRight >= popoverWidth + 28
      ? Math.max(16, Math.min(targetRect.top - 12, viewportHeight - estimatedPopoverHeight - 16))
      : roomBelow >= estimatedPopoverHeight + 24
        ? targetRect.bottom + 14
        : Math.max(16, targetRect.top - estimatedPopoverHeight - 14);

  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      <div className="fixed left-0 right-0 top-0 bg-[#061811]/72 backdrop-blur-[1px]" style={{ height: Math.max(0, targetRect.top - 7) }} />
      <div
        className="fixed left-0 bg-[#061811]/72 backdrop-blur-[1px]"
        style={{ top: Math.max(0, targetRect.top - 7), width: Math.max(0, targetRect.left - 7), height: targetRect.height + 14 }}
      />
      <div
        className="fixed right-0 bg-[#061811]/72 backdrop-blur-[1px]"
        style={{
          top: Math.max(0, targetRect.top - 7),
          left: targetRect.right + 7,
          height: targetRect.height + 14
        }}
      />
      <div className="fixed bottom-0 left-0 right-0 bg-[#061811]/72 backdrop-blur-[1px]" style={{ top: targetRect.bottom + 7 }} />

      <div
        className="pointer-events-none fixed rounded-xl border-2 border-[#8ce0b0] shadow-[0_0_0_4px_rgba(140,224,176,0.2),0_0_30px_rgba(140,224,176,0.35)]"
        style={{
          top: targetRect.top - 5,
          left: targetRect.left - 5,
          width: targetRect.width + 10,
          height: targetRect.height + 10
        }}
      />

      <section
        ref={popoverRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-tour-title"
        className="fixed overflow-hidden rounded-2xl border bg-white shadow-[0_25px_80px_rgba(0,0,0,0.3)]"
        style={{ top: popoverTop, left: popoverLeft, width: popoverWidth }}
      >
        <div className="border-b bg-[#f4f8f5] px-5 py-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Admin tour · {stepIndex + 1} of {tourSteps.length}
            </p>
            <button
              type="button"
              onClick={closeTour}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-black/5 hover:text-foreground"
              aria-label="Close admin tour"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <h2 id="admin-tour-title" className="mt-3 text-xl font-semibold">{step.title}</h2>
        </div>

        <div className="px-5 py-5">
          <p className="text-sm leading-7 text-muted-foreground">{step.description}</p>

          <div className="mt-5 flex gap-1" aria-label="Tour progress">
            {tourSteps.map((tourStep, index) => (
              <span
                key={tourStep.target}
                className={`h-1 flex-1 rounded-full ${index <= stepIndex ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <button type="button" onClick={closeTour} className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Skip
            </button>
            <div className="flex gap-2">
              {stepIndex > 0 ? (
                <Button type="button" variant="outline" size="sm" onClick={() => setStepIndex((index) => index - 1)}>
                  <ChevronLeft aria-hidden />
                  Back
                </Button>
              ) : null}
              {stepIndex < tourSteps.length - 1 ? (
                <Button type="button" size="sm" onClick={() => setStepIndex((index) => index + 1)}>
                  Next
                  <ChevronRight aria-hidden />
                </Button>
              ) : (
                <Button type="button" size="sm" onClick={closeTour}>
                  Finish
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
