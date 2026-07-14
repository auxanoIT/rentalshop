"use client";

import { ArrowRight, CheckCircle2, Mail, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PublicLeadMagnet } from "@/lib/sanity/queries";

type LeadMagnetPopupProps = {
  offer: PublicLeadMagnet | null;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

function storageKey(offerId: string) {
  return `itshop-lead-magnet:${offerId}:last-shown`;
}

export function LeadMagnetPopup({ offer }: LeadMagnetPopupProps) {
  const [open, setOpen] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const hasTriggeredRef = useRef(false);
  const triggerSourceRef = useRef("lead_magnet_popup");

  const delayHours = Math.max(1, offer?.delayHours ?? 2);

  useEffect(() => {
    if (!offer) return;

    const canShow = () => {
      try {
        const lastShown = window.localStorage.getItem(storageKey(offer.id));
        if (!lastShown) return true;
        return Date.now() - Number(lastShown) > delayHours * 60 * 60 * 1000;
      } catch {
        return true;
      }
    };

    const showPopup = (source: string) => {
      if (hasTriggeredRef.current || open || !canShow()) return;
      hasTriggeredRef.current = true;
      triggerSourceRef.current = source;
      setOpen(true);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (event.clientY <= 24) {
        showPopup("exit_intent_popup");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    const footer = document.getElementById("site-footer");
    const observer = footer
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              showPopup("footer_reached_popup");
            }
          },
          { threshold: 0.25 }
        )
      : null;

    if (footer && observer) observer.observe(footer);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      observer?.disconnect();
    };
  }, [delayHours, offer, open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function markSeen(hours = delayHours) {
    if (!offer) return;
    try {
      window.localStorage.setItem(storageKey(offer.id), String(Date.now()));
      window.localStorage.setItem(
        `${storageKey(offer.id)}:delay-hours`,
        String(hours)
      );
    } catch {
      // Ignore storage errors; the popup should still work.
    }
  }

  function closePopup() {
    markSeen();
    setOpen(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!offer) return;
    if (offer.isPreview) return;

    setSubmitState("submitting");
    setErrorMessage("");

    const response = await fetch("/api/lead-magnet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        leadMagnetId: offer.id,
        source: triggerSourceRef.current
      })
    });
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      setSubmitState("error");
      setErrorMessage(
        data?.error?.message ?? "Unable to send the guide right now."
      );
      return;
    }

    markSeen(data?.submission?.delayHours ?? delayHours);
    setSubmitState("success");
  }

  if (!offer || !open) return null;

  const isSubmitting = submitState === "submitting";
  const isSuccess = submitState === "success";
  const isPreview = Boolean(offer.isPreview);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 px-4 py-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-magnet-title"
        className="relative max-h-[calc(100vh-32px)] w-full max-w-[520px] overflow-y-auto rounded-lg border bg-white shadow-[0_30px_90px_rgba(0,0,0,0.28)]"
      >
        <button
          type="button"
          onClick={closePopup}
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-foreground shadow-sm transition-colors hover:bg-white focus-ring"
          aria-label="Close offer popup"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="bg-[linear-gradient(135deg,#087443,#06633a)] px-5 pb-9 pt-6 text-primary-foreground sm:px-7">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
            {isSuccess ? (
              <CheckCircle2 className="h-5 w-5" aria-hidden />
            ) : (
              <Mail className="h-5 w-5" aria-hidden />
            )}
          </div>
          <h2
            id="lead-magnet-title"
            className="mt-4 max-w-md text-2xl font-semibold leading-tight tracking-tight sm:text-[28px]"
          >
            {isSuccess ? offer.successTitle : offer.title}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/82 sm:text-base">
            {isSuccess ? offer.successMessage : offer.subtitle}
          </p>
          {isPreview && !isSuccess ? (
            <p className="mt-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
              Local preview
            </p>
          ) : null}
        </div>

        <div className="-mt-5 px-5 pb-5 sm:px-7">
          <div className="rounded-lg border bg-card p-4 shadow-sm sm:p-5">
            {isSuccess ? (
              <div className="space-y-4">
                <p className="text-sm leading-6 text-muted-foreground">
                  The PDF link has been sent to your email. If you do not see it
                  immediately, check your spam or promotions folder.
                </p>
                <Button type="button" className="w-full" onClick={closePopup}>
                  Close
                  <ArrowRight aria-hidden />
                </Button>
              </div>
            ) : (
              <form className="grid gap-3" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                  <Label htmlFor="lead-magnet-name">Name</Label>
                  <Input
                    id="lead-magnet-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-magnet-email">Email address</Label>
                  <Input
                    id="lead-magnet-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                {submitState === "error" ? (
                  <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {errorMessage}
                  </p>
                ) : null}
                {isPreview ? (
                  <p className="rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-sm leading-6 text-primary">
                    Preview only. Publish an active Lead Magnet in Sanity with
                    a PDF file to enable email delivery.
                  </p>
                ) : null}
                <Button type="submit" size="lg" disabled={isSubmitting || isPreview}>
                  {isSubmitting ? "Sending..." : offer.buttonText}
                  <ArrowRight aria-hidden />
                </Button>
                <p className="text-xs leading-5 text-muted-foreground">
                  We will email the PDF link to you. The download link is not
                  shown on this page.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
