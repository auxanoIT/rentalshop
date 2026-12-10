"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackRentalLead } from "@/lib/analytics";

type ContactFormProps = {
  defaultSubject?: string;
};

export function ContactForm({ defaultSubject = "" }: ContactFormProps) {
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setState("error");
      setError(data?.error?.message ?? "Unable to send message");
      return;
    }

    form.reset();
    setState("success");
    trackRentalLead();
    } catch {
      setState("error");
      setError("Unable to connect. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border bg-card p-5 shadow-sm md:p-8"
    >
      <div className="border-b pb-6">
        <p className="text-sm font-semibold text-primary">Request form</p>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
          Tell us what you need
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          The more detail you provide, the easier it is to confirm suitable
          equipment and availability.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            className="h-12 bg-background"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="h-12 bg-background"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234"
            className="h-12 bg-background"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="subject">Subject</Label>
          <Input
            id="subject"
            name="subject"
            defaultValue={defaultSubject}
            placeholder="What is this request about?"
            className="h-12 bg-background"
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Tell us the equipment, quantity, rental dates, delivery city, and any special requirements."
            className="min-h-40 resize-y bg-background"
            required
          />
        </div>
      </div>

      {state === "success" ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 border border-[#b8e2c7] bg-[#edfdf3] px-4 py-3 text-sm text-[#166534]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>Message received.</p>
        </div>
      ) : null}
      {state === "error" ? (
        <p
          role="alert"
          className="mt-5 border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-muted-foreground">
          Your request goes to the ITShop admin team for availability and
          rental review.
        </p>
        <Button
          type="submit"
          size="lg"
          className="min-w-40 sm:self-end"
          disabled={state === "submitting"}
        >
          {state === "submitting" ? (
            <Loader2 className="animate-spin" aria-hidden />
          ) : null}
          Send message
          {state !== "submitting" ? <ArrowRight aria-hidden /> : null}
        </Button>
      </div>
    </form>
  );
}
