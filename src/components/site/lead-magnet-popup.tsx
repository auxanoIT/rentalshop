"use client";

import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  Inbox,
  Loader2,
  LockKeyhole,
  Mail,
  X
} from "lucide-react";
import { FormEvent, MouseEvent, useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PublicLeadMagnet } from "@/lib/sanity/queries";

type LeadMagnetPopupProps = {
  offer: PublicLeadMagnet | null;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

type SuccessCopy = {
  title: string;
  message: string;
};

const guideBenefits = [
  "Plan device quantity and rental dates",
  "Prepare delivery and setup requirements",
  "Avoid last-minute rental delays"
];

function storageKey(offerId: string) {
  return `itshop-lead-magnet:${offerId}:last-shown`;
}

export function LeadMagnetPopup({ offer }: LeadMagnetPopupProps) {
  const [open, setOpen] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successCopy, setSuccessCopy] = useState<SuccessCopy | null>(null);
  const hasTriggeredRef = useRef(false);
  const triggerSourceRef = useRef("lead_magnet_popup");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const delayHours = Math.max(1, offer?.delayHours ?? 2);

  const markSeen = useCallback(
    (hours = delayHours) => {
      if (!offer) return;
      try {
        window.localStorage.setItem(storageKey(offer.id), String(Date.now()));
        window.localStorage.setItem(`${storageKey(offer.id)}:delay-hours`, String(hours));
      } catch {
        // The offer can still work when browser storage is unavailable.
      }
    },
    [delayHours, offer]
  );

  const closePopup = useCallback(() => {
    markSeen();
    setOpen(false);
  }, [markSeen]);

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
      if (hasTriggeredRef.current || !canShow()) return;
      hasTriggeredRef.current = true;
      triggerSourceRef.current = source;
      setOpen(true);
    };

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      if (event.clientY <= 24) showPopup("exit_intent_popup");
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
  }, [delayHours, offer]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closePopup, open]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) closePopup();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!offer || offer.isPreview) return;

    setSubmitState("submitting");
    setErrorMessage("");

    try {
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
        setErrorMessage(data?.error?.message ?? "Unable to send the guide right now.");
        return;
      }

      markSeen(data?.submission?.delayHours ?? delayHours);
      setSuccessCopy({
        title: data?.submission?.successTitle ?? offer.successTitle,
        message: data?.submission?.successMessage ?? offer.successMessage
      });
      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setErrorMessage("We could not connect right now. Please check your connection and try again.");
    }
  }

  if (!offer || !open) return null;

  const isSubmitting = submitState === "submitting";
  const isSuccess = submitState === "success";
  const isPreview = Boolean(offer.isPreview);
  const confirmation = successCopy ?? {
    title: offer.successTitle,
    message: offer.successMessage
  };

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-[#07150f]/68 px-4 py-5 backdrop-blur-[3px]"
      onMouseDown={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-magnet-title"
        aria-describedby="lead-magnet-description"
        className="relative grid max-h-[calc(100dvh-40px)] w-full max-w-[800px] animate-[leadMagnetEnter_220ms_ease-out] overflow-y-auto rounded-lg border border-white/15 bg-white shadow-[0_32px_90px_rgba(0,0,0,0.34)] md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closePopup}
          className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/8 bg-white text-foreground shadow-sm transition-colors hover:bg-muted focus-ring"
          aria-label="Close offer popup"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="relative overflow-hidden bg-[#073d2d] px-5 py-6 text-white sm:px-7 md:min-h-[520px] md:px-8 md:py-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
            <FileText className="h-4 w-4" aria-hidden />
            Free PDF guide
          </div>

          <h2
            id="lead-magnet-title"
            className="mt-4 max-w-sm text-2xl font-semibold leading-tight sm:text-[30px]"
          >
            {offer.title}
          </h2>
          <p
            id="lead-magnet-description"
            className="mt-3 max-w-sm text-sm leading-6 text-white/76"
          >
            {offer.subtitle}
          </p>

          <div className="mt-5 hidden gap-3 md:grid">
            {guideBenefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 text-sm text-white/88">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#b9e46d] text-[#073d2d]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                </span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 hidden md:block">
            <div className="relative mx-auto w-[225px] rotate-[-2deg] rounded-md border border-white/25 bg-[#f7faf8] p-4 text-[#111812] shadow-[0_20px_45px_rgba(0,0,0,0.25)]">
              <div className="flex items-center justify-between border-b border-[#d9e2dc] pb-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary">ITShop</span>
                <Mail className="h-4 w-4 text-primary" aria-hidden />
              </div>
              <p className="mt-4 text-base font-semibold leading-tight">Laptop Rental Planning Guide</p>
              <p className="mt-2 text-[0.7rem] leading-4 text-muted-foreground">
                A practical checklist for Nigerian teams, schools, events, and training centres.
              </p>
              <div className="mt-4 h-1.5 w-14 rounded-full bg-[#b9e46d]" />
            </div>
          </div>

          {isPreview ? (
            <span className="mt-5 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/80">
              Local preview
            </span>
          ) : null}
        </div>

        <div className="flex min-h-0 flex-col justify-center bg-white px-5 py-6 sm:px-8 sm:py-8 md:px-9">
          {isSuccess ? (
            <div className="text-center" aria-live="polite">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-secondary text-primary">
                <CheckCircle2 className="h-8 w-8" strokeWidth={2.25} aria-hidden />
              </span>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Guide sent successfully
              </p>
              <h3 className="mt-2 text-2xl font-semibold leading-tight">{confirmation.title}</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                {confirmation.message}
              </p>

              <div className="mt-6 rounded-lg border bg-[#f7faf8] p-4 text-left">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-primary shadow-sm">
                    <Inbox className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">Sent to</p>
                    <p className="mt-0.5 truncate text-sm font-semibold">{email}</p>
                  </div>
                </div>
                <p className="mt-3 border-t pt-3 text-xs leading-5 text-muted-foreground">
                  Delivery can take a few minutes. Check your spam or promotions folder if it does not appear.
                </p>
              </div>

              <Button type="button" size="lg" className="mt-6 w-full" onClick={closePopup}>
                Continue browsing
                <ArrowRight aria-hidden />
              </Button>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">Send it to your inbox</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Get the PDF link by email.</p>
                </div>
              </div>

              <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                  <Label htmlFor="lead-magnet-name">
                    Name <span className="font-normal text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="lead-magnet-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className="h-12 bg-[#f7faf8] px-4"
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
                    className="h-12 bg-[#f7faf8] px-4"
                  />
                </div>

                {submitState === "error" ? (
                  <p
                    className="rounded-md border border-destructive/20 bg-destructive/8 px-3 py-2.5 text-sm text-destructive"
                    role="alert"
                  >
                    {errorMessage}
                  </p>
                ) : null}

                {isPreview ? (
                  <p className="rounded-md border border-primary/20 bg-primary/5 px-3 py-2.5 text-sm leading-6 text-primary">
                    Preview only. Publish an active Lead Magnet in Sanity with a PDF file to enable email delivery.
                  </p>
                ) : null}

                <Button type="submit" size="lg" className="h-12 w-full" disabled={isSubmitting || isPreview}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" aria-hidden />
                      Sending your guide...
                    </>
                  ) : (
                    <>
                      {offer.buttonText}
                      <ArrowRight aria-hidden />
                    </>
                  )}
                </Button>

                <div className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                  <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                  <p>
                    We will only use this address to send the guide. See our{" "}
                    <a href="/privacy-policy" className="font-medium text-primary hover:underline">
                      privacy policy
                    </a>
                    .
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
