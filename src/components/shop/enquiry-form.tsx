"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SALES_EMAIL, SALES_PHONE, SALES_PHONE_HREF } from "@/lib/shop";

type Option = {id:string;label:string};
export function EnquiryForm({options,selectedProduct=""}: {options:Option[];selectedProduct?:string}) {
  const [state,setState] = useState<"idle"|"submitting"|"success"|"error">("idle");
  const [error,setError] = useState("");
  const [reference,setReference] = useState("");
  const submissionId = useRef<string | null>(null);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form=event.currentTarget;
    setState("submitting");setError("");
    submissionId.current ??= crypto.randomUUID();
    try {
      const response=await fetch("/api/pre-owned/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Object.fromEntries(new FormData(form).entries()),submissionId:submissionId.current})});
      const data=await response.json().catch(()=>null);
      if(!response.ok) throw new Error(data?.error?.message || "Unable to send your enquiry. Please try again.");
      setReference(data.reference);setState("success");
    } catch(error) {
      setError(error instanceof Error ? error.message : "Unable to connect. Please try again.");setState("error");
    }
  }
  if(state==="success") return <div role="status" className="rounded-xl border bg-white p-6 md:p-8"><h2 className="text-2xl font-semibold text-primary">Enquiry received</h2><p className="mt-3 leading-7 text-muted-foreground">Thank you. Our sales team will follow up using your contact details to discuss the laptop and availability.</p><p className="mt-4 break-all text-xs text-muted-foreground">Reference: {reference}</p><Link href="/pre-owned" className="mt-6 inline-block font-semibold text-primary">Continue browsing laptops →</Link></div>;
  return <form onSubmit={submit} className="rounded-xl border bg-white p-6 md:p-8">
    <h2 className="text-2xl font-semibold">Tell us what you’re looking for</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Send your details and our sales team will help you choose your laptop.</p>
    <fieldset disabled={state==="submitting"} className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2">
      <div className="grid gap-2"><Label htmlFor="sales-name">Full name</Label><Input id="sales-name" name="name" autoComplete="name" required minLength={2} maxLength={100} /></div>
      <div className="grid gap-2"><Label htmlFor="sales-phone">Phone / WhatsApp number</Label><Input id="sales-phone" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={25} /></div>
      <div className="grid gap-2"><Label htmlFor="sales-email">Email address</Label><Input id="sales-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      <div className="grid gap-2"><Label htmlFor="sales-city">City</Label><Input id="sales-city" name="city" autoComplete="address-level2" required minLength={2} maxLength={100} /></div>
      <div className="grid min-w-0 gap-2 sm:col-span-2"><Label htmlFor="sales-product">Laptop of interest</Label><Select id="sales-product" name="productId" defaultValue={selectedProduct} className="w-full min-w-0"><option value="">Help me choose a laptop</option>{options.map(option=><option key={option.id} value={option.id}>{option.label}</option>)}</Select></div>
      <div className="grid gap-2"><Label htmlFor="sales-quantity">Quantity</Label><Input id="sales-quantity" name="quantity" type="number" defaultValue={1} min={1} max={50} required /></div>
      <div className="grid gap-2"><Label htmlFor="sales-preference">How should we contact you?</Label><Select id="sales-preference" name="preferredContact" defaultValue="WhatsApp"><option>WhatsApp</option><option>Email</option><option>Phone</option></Select></div>
      <div className="grid gap-2 sm:col-span-2"><Label htmlFor="sales-message">Your enquiry</Label><Textarea id="sales-message" name="message" placeholder="Tell us your budget, what you need the laptop for, or any questions." required minLength={5} maxLength={2000} /></div>
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    </fieldset>
    {error && <p role="alert" className="mt-5 text-sm text-destructive">{error}</p>}
    <p className="mt-5 text-xs leading-5 text-muted-foreground">We’ll use these details to respond to your enquiry. Read our <Link href="/privacy-policy" className="underline">privacy policy</Link>.</p>
    <Button type="submit" size="lg" disabled={state==="submitting"} className="mt-5 w-full sm:w-auto">{state==="submitting" ? "Sending…" : "Send enquiry"}</Button>
    <p className="mt-5 text-xs leading-6 text-muted-foreground">Prefer to contact us directly? <a href={SALES_PHONE_HREF} className="font-medium text-primary">{SALES_PHONE}</a> · <a href={`mailto:${SALES_EMAIL}`} className="font-medium text-primary">{SALES_EMAIL}</a></p>
  </form>;
}
