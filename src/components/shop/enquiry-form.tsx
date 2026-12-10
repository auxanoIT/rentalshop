"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Laptop, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SALES_EMAIL, SALES_PHONE, SALES_PHONE_HREF, salesEnquiryUrl, type ShopProduct } from "@/lib/shop";
import { EnquiryProductSummary } from "@/components/shop/enquiry-product-summary";
import { trackPreOwnedLead } from "@/lib/analytics";

type Option = {id:string;label:string};
export function EnquiryForm({options,products,selectedProduct=""}: {options:Option[];products:ShopProduct[];selectedProduct?:string}) {
  const [productId,setProductId] = useState(selectedProduct);
  const product = products.find(item=>item.id===productId);
  const [state,setState] = useState<"idle"|"submitting"|"success"|"error">("idle");
  const [error,setError] = useState("");
  const [reference,setReference] = useState("");
  const submissionId = useRef<string | null>(null);
  const confirmationHeading = useRef<HTMLHeadingElement>(null);
  useEffect(()=>{if(state==="success")confirmationHeading.current?.focus();},[state]);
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
      trackPreOwnedLead();
    } catch(error) {
      setError(error instanceof Error ? error.message : "Unable to connect. Please try again.");setState("error");
    }
  }
  if(state==="success") return <section aria-labelledby="enquiry-confirmation" className="mx-auto max-w-3xl rounded-2xl border bg-white px-5 py-8 shadow-[0_12px_45px_rgba(7,61,45,0.04)] sm:p-10">
    <div role="status" className="text-center"><span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#eaf4e8]"><Check className="h-10 w-10 text-primary" strokeWidth={2.5} aria-hidden /></span><h1 ref={confirmationHeading} id="enquiry-confirmation" className="mt-5 text-3xl font-semibold tracking-tight outline-none sm:text-4xl" tabIndex={-1}>Enquiry received</h1><p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">Thank you. Our sales team will contact you {product ? "about this laptop." : "to help you find the right laptop."}</p></div>
    {product && <div className="mt-7"><EnquiryProductSummary product={product} compact /></div>}
    <h2 className="mt-7 text-xl font-semibold">What happens next</h2><ol className="mt-4 grid gap-3">{["We have received your enquiry","Our team will reach out using your preferred contact method"].map((step,index)=><li key={step} className="flex items-center gap-3 rounded-lg bg-[#f3f8f2] px-4 py-3 text-sm"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#d8ead4] font-semibold text-[#075b37]">{index+1}</span>{step}</li>)}</ol>
    <div className="mt-5 rounded-lg border bg-[#fbfdfb] px-4 py-3 text-xs leading-6 sm:flex sm:items-center sm:gap-4"><p className="shrink-0 text-muted-foreground">Enquiry reference</p><p className="break-all font-mono font-medium">{reference}</p></div>
    <Button asChild size="lg" className="mt-7 w-full"><Link href="/pre-owned">Continue browsing <ArrowRight aria-hidden /></Link></Button><a href={product ? salesEnquiryUrl(product) : "https://wa.me/2348179793275"} target="_blank" rel="noreferrer" className="mt-4 block text-center text-sm font-semibold text-primary">Chat on WhatsApp</a><p className="mt-6 text-center text-xs leading-6 text-muted-foreground"><a href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a> · <a href={SALES_PHONE_HREF}>{SALES_PHONE}</a></p>
  </section>;
  return <><div className="mb-8 text-center sm:mb-10"><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{product ? "Enquire about this laptop" : "Find your next laptop"}</h1><p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">Share your details. Our sales team will help with your next step.</p></div><div className="grid items-start gap-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-6">
  <aside className="rounded-xl border bg-[#f8fbf8] p-5 sm:p-6">{product ? <EnquiryProductSummary product={product} /> : <div><Laptop className="mb-5 h-14 w-14 text-primary" aria-hidden /><h2 className="text-2xl font-semibold">Let’s find your match</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">Tell us your budget and what you’ll use your laptop for. We’ll help you compare suitable options.</p></div>}<div className="mt-6 border-t pt-5"><h3 className="font-semibold">Need a quick answer?</h3><a href={SALES_PHONE_HREF} className="mt-4 flex items-center gap-2 text-sm font-medium text-primary"><Phone className="h-4 w-4 shrink-0" aria-hidden />{SALES_PHONE}</a><a href={`mailto:${SALES_EMAIL}`} className="mt-3 flex items-center gap-2 text-sm font-medium text-primary"><Mail className="h-4 w-4 shrink-0" aria-hidden />{SALES_EMAIL}</a></div></aside>
  <form onSubmit={submit} className="min-w-0 rounded-xl border bg-white p-5 sm:p-7">
    <h2 className="text-xl font-semibold">Your contact details</h2>
    <fieldset disabled={state==="submitting"} className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2">
      <div className="grid gap-2"><Label htmlFor="sales-name">Full name</Label><Input id="sales-name" name="name" autoComplete="name" required minLength={2} maxLength={100} /></div>
      <div className="grid gap-2"><Label htmlFor="sales-phone">Phone / WhatsApp number</Label><Input id="sales-phone" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={25} /></div>
      <div className="grid gap-2"><Label htmlFor="sales-email">Email address</Label><Input id="sales-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      <div className="grid gap-2"><Label htmlFor="sales-city">City</Label><Input id="sales-city" name="city" autoComplete="address-level2" required minLength={2} maxLength={100} /></div>
      <h2 className="mt-1 text-xl font-semibold sm:col-span-2">Your enquiry</h2>
      <div className="grid min-w-0 gap-2 sm:col-span-2"><Label htmlFor="sales-product">Laptop of interest</Label><Select id="sales-product" name="productId" value={productId} onChange={event=>setProductId(event.target.value)} className="w-full min-w-0"><option value="">Help me choose a laptop</option>{options.map(option=><option key={option.id} value={option.id}>{option.label}</option>)}</Select></div>
      <div className="grid gap-2"><Label htmlFor="sales-quantity">Quantity</Label><Input id="sales-quantity" name="quantity" type="number" defaultValue={1} min={1} max={50} required /></div>
      <div className="grid gap-2"><Label htmlFor="sales-preference">Preferred contact</Label><Select id="sales-preference" name="preferredContact" defaultValue="WhatsApp"><option>WhatsApp</option><option>Email</option><option>Phone</option></Select></div>
      <div className="grid gap-2 sm:col-span-2"><Label htmlFor="sales-message">Message</Label><Textarea id="sales-message" name="message" placeholder="Tell us your budget, what you need the laptop for, or any questions." required minLength={5} maxLength={2000} className="min-h-28" /></div>
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    </fieldset>
    {error && <p role="alert" className="mt-5 text-sm text-destructive">{error}</p>}
    <p className="mt-5 text-xs leading-5 text-muted-foreground">We’ll use these details to respond to your enquiry. Read our <Link href="/privacy-policy" className="underline">privacy policy</Link>.</p>
    <Button type="submit" size="lg" disabled={state==="submitting"} className="mt-5 w-full">{state==="submitting" ? "Sending…" : "Send enquiry"}<ArrowRight aria-hidden /></Button>
  </form></div></>;
}
