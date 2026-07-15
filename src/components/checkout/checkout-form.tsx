"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

import { CheckoutIdentitySection, type IdentityUiState } from "@/components/checkout/checkout-identity-section";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getCartItemKey, useCartStore } from "@/lib/client/stores/cart.store";
import { useCheckoutStore } from "@/lib/client/stores/checkout.store";
import { daysBetween, formatNaira } from "@/lib/utils";

type SubmissionState = "idle" | "submitting" | "success" | "error";
type PricingState = "idle" | "loading" | "ready" | "error";
type CustomerType = "INDIVIDUAL" | "COMPANY" | "INSTITUTION";

type UploadedIdentityDocument = {
  key: string;
  documentType: "NIN_SLIP" | "REGISTRATION_DOCUMENT" | "AUTHORIZATION_LETTER" | "REPRESENTATIVE_ID";
  fileName: string;
  mimeType: string;
  sizeBytes: number;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneCharactersPattern = /^\+?[0-9()\s-]+$/;

type PricingLine = {
  productSlug: string;
  quantity: number;
  rentalDays: number;
  dailyRate: number;
  subtotal: number;
  discount: number;
  total: number;
};

type PricingQuote = {
  items: PricingLine[];
  quantity: number;
  rentalDays: number;
  minimumDays: number;
  subtotal: number;
  discount: number;
  deliveryFeeEstimate: number;
  total: number;
  securityDepositIncluded: false;
};

export function CheckoutForm() {
  const { items, clear } = useCartStore();
  const { startDate, returnDate, purpose, setDates, setPurpose } = useCheckoutStore();
  const [state, setState] = useState<SubmissionState>("idle");
  const [error, setError] = useState("");
  const [pricingState, setPricingState] = useState<PricingState>("idle");
  const [pricingError, setPricingError] = useState("");
  const [priceQuote, setPriceQuote] = useState<PricingQuote | null>(null);
  const [priceQuoteKey, setPriceQuoteKey] = useState("");
  const [customerType, setCustomerType] = useState<CustomerType>("INDIVIDUAL");
  const [identityState, setIdentityState] = useState<IdentityUiState>("idle");
  const [identityMessage, setIdentityMessage] = useState("");
  const [identityToken, setIdentityToken] = useState("");
  const identityRequestId = useRef("");
  const formRef = useRef<HTMLFormElement>(null);
  const rentalDays = daysBetween(startDate, returnDate);
  const orderQuantity = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const stockRequestItems = useMemo(
    () => items.filter((item) => item.availableQty !== undefined && item.quantity > item.availableQty),
    [items]
  );
  const hasStockRequest = stockRequestItems.length > 0;
  const quoteItems = useMemo(
    () =>
      items.map((item) => ({
        productSlug: item.variantSlug ?? item.slug,
        quantity: item.quantity
      })),
    [items]
  );
  const quoteRequestKey = useMemo(
    () => JSON.stringify({ items: quoteItems, startDate, returnDate }),
    [quoteItems, returnDate, startDate]
  );
  const activePriceQuote = priceQuoteKey === quoteRequestKey ? priceQuote : null;
  const priceLinesBySlug = useMemo(
    () => new Map(activePriceQuote?.items.map((line) => [line.productSlug, line]) ?? []),
    [activePriceQuote]
  );
  const effectivePricingState: PricingState =
    items.length === 0
      ? "idle"
      : rentalDays <= 0
        ? "error"
        : activePriceQuote
          ? "ready"
          : pricingState === "error"
            ? "error"
            : "loading";
  const effectivePricingError = rentalDays <= 0 ? "Return date must be after start date" : pricingError;

  useEffect(() => {
    if (items.length === 0 || rentalDays <= 0) return;

    const controller = new AbortController();

    void Promise.resolve().then(async () => {
      setPricingState("loading");
      setPricingError("");

      try {
        const response = await fetch("/api/pricing/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            items: quoteItems,
            startDate,
            returnDate
          })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data?.error?.message ?? "Unable to calculate checkout total");
        }
        setPriceQuote(data.price as PricingQuote);
        setPriceQuoteKey(quoteRequestKey);
        setPricingState("ready");
      } catch (quoteError) {
        if (quoteError instanceof DOMException && quoteError.name === "AbortError") return;
        setPriceQuote(null);
        setPriceQuoteKey("");
        setPricingState("error");
        setPricingError(quoteError instanceof Error ? quoteError.message : "Unable to calculate checkout total");
      }
    });

    return () => controller.abort();
  }, [items.length, quoteItems, quoteRequestKey, rentalDays, returnDate, startDate]);

  function resetIdentity() {
    setIdentityState("idle");
    setIdentityMessage("");
    setIdentityToken("");
    identityRequestId.current = "";
  }

  function handleIdentityFieldChange() {
    if (identityToken) resetIdentity();
  }

  function ensureRequestId() {
    if (!identityRequestId.current) identityRequestId.current = window.crypto.randomUUID();
    return identityRequestId.current;
  }

  function reportIdentityFields(names: string[]) {
    const form = formRef.current;
    if (!form) return false;
    for (const name of names) {
      const field = form.elements.namedItem(name);
      if (field instanceof HTMLInputElement && !field.reportValidity()) return false;
    }
    const consent = form.elements.namedItem("identityConsent");
    if (consent instanceof HTMLInputElement && !consent.reportValidity()) return false;
    return true;
  }

  async function verifyIdentity() {
    const form = formRef.current;
    if (!form) return;
    const individualFields = ["firstName", "lastName", "dateOfBirth", "nin"];
    const organisationFields = ["companyName", "representativeFirstName", "representativeLastName"];
    if (!reportIdentityFields(customerType === "INDIVIDUAL" ? individualFields : organisationFields)) return;

    const data = new FormData(form);
    setIdentityState("verifying");
    setIdentityMessage("");

    try {
      const individual = customerType === "INDIVIDUAL";
      const response = await fetch(
        individual ? "/api/identity-verifications/nin" : "/api/identity-verifications/organisation",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            individual
              ? {
                  requestId: ensureRequestId(),
                  firstName: data.get("firstName"),
                  middleName: data.get("middleName") || undefined,
                  lastName: data.get("lastName"),
                  dateOfBirth: data.get("dateOfBirth"),
                  nin: data.get("nin"),
                  consentAccepted: data.get("identityConsent") === "on"
                }
              : {
                  requestId: ensureRequestId(),
                  customerType,
                  organisationName: data.get("companyName"),
                  registrationNumber: data.get("registrationNumber") || undefined,
                  representativeFirstName: data.get("representativeFirstName"),
                  representativeLastName: data.get("representativeLastName"),
                  consentAccepted: data.get("identityConsent") === "on"
                }
          )
        }
      );
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message ?? "Unable to verify identity");
      setIdentityToken(result.verification.identityToken);
      setIdentityState(result.verification.requiresManualReview ? "manual" : "verified");
      setIdentityMessage(
        result.verification.requiresManualReview
          ? "You can pay now. ITShop team will contact you immediately for your verify location"
          : "Your NIN details matched. Upload the NIN document for the final admin review."
      );
    } catch (verificationError) {
      // A rejected or invalid attempt must not pin the next correction to the
      // same provider idempotency key.
      identityRequestId.current = "";
      setIdentityState("error");
      setIdentityMessage(verificationError instanceof Error ? verificationError.message : "Identity verification failed");
    }
  }

  async function uploadIdentityFile(
    file: File,
    documentType: UploadedIdentityDocument["documentType"]
  ): Promise<UploadedIdentityDocument> {
    if (!identityToken) throw new Error("Verify identity before uploading documents");
    if (file.size > 8 * 1024 * 1024) throw new Error(`${file.name} exceeds the 8MB limit`);
    const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) throw new Error(`${file.name} must be a PDF, JPG, PNG, or WebP file`);

    const presignResponse = await fetch("/api/identity-documents/presign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identityToken,
        fileName: file.name,
        mimeType: file.type,
        sizeBytes: file.size
      })
    });
    const presignData = await presignResponse.json().catch(() => ({}));
    if (!presignResponse.ok) throw new Error(presignData?.error?.message ?? "Unable to prepare document upload");
    const upload = presignData.upload;

    if (!upload.mock) {
      const uploadResponse = await fetch(upload.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file
      });
      if (!uploadResponse.ok) throw new Error(`Unable to upload ${file.name}`);
    }

    return {
      key: upload.key,
      documentType,
      fileName: upload.fileName,
      mimeType: file.type,
      sizeBytes: file.size
    };
  }

  function requiredFile(formData: FormData, name: string) {
    const value = formData.get(name);
    if (!(value instanceof File) || value.size === 0) throw new Error("Upload all required identity documents");
    return value;
  }

  async function submitCheckout(formData: FormData) {
    setState("submitting");
    setError("");

    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const phoneDigitCount = phone.replace(/\D/g, "").length;

    if (!emailPattern.test(email)) {
      setState("error");
      setError("Enter a valid email address before continuing.");
      return;
    }

    if (!phoneCharactersPattern.test(phone) || phoneDigitCount < 7 || phoneDigitCount > 15) {
      setState("error");
      setError("Enter a valid phone number containing 7 to 15 digits.");
      return;
    }

    if (effectivePricingState !== "ready" || !activePriceQuote) {
      setState("error");
      setError(effectivePricingError || "Checkout total is not ready yet.");
      return;
    }

    if (!identityToken || !["verified", "manual"].includes(identityState)) {
      setState("error");
      setError("Complete the identity step before payment.");
      return;
    }

    try {
      const identityDocuments = customerType === "INDIVIDUAL"
        ? [await uploadIdentityFile(requiredFile(formData, "ninDocument"), "NIN_SLIP")]
        : await Promise.all([
            uploadIdentityFile(requiredFile(formData, "registrationDocument"), "REGISTRATION_DOCUMENT"),
            uploadIdentityFile(requiredFile(formData, "authorizationLetter"), "AUTHORIZATION_LETTER"),
            uploadIdentityFile(requiredFile(formData, "representativeId"), "REPRESENTATIVE_ID")
          ]);
      const firstName = String(formData.get(customerType === "INDIVIDUAL" ? "firstName" : "representativeFirstName") ?? "").trim();
      const middleName = customerType === "INDIVIDUAL" ? String(formData.get("middleName") ?? "").trim() : "";
      const lastName = String(formData.get(customerType === "INDIVIDUAL" ? "lastName" : "representativeLastName") ?? "").trim();
      const name = [firstName, middleName, lastName].filter(Boolean).join(" ");
      const payload = {
        customerType,
        name,
        companyName: customerType === "INDIVIDUAL" ? undefined : formData.get("companyName") || undefined,
        contactName: customerType === "INDIVIDUAL" ? undefined : name,
        phone,
        email,
        deliveryAddress: formData.get("deliveryAddress"),
        city: formData.get("city") || undefined,
        state: formData.get("state") || undefined,
        purpose,
        notes: formData.get("notes") || undefined,
        identityToken,
        identityDocuments,
        rentalStartDate: startDate,
        returnDate,
        items: items.map((item) => ({
          productSlug: item.variantSlug ?? item.slug,
          quantity: item.quantity
        })),
        documentsMode: "UPLOAD",
        paymentMethod: "PAYSTACK",
        agreementAccepted: formData.get("agreementAccepted") === "on"
      };
      const orderResponse = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const orderData = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(orderData?.error?.message ?? "Unable to create order");

      const paymentResponse = await fetch("/api/payments/paystack/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: orderData.order.id,
          checkoutToken: orderData.order.checkoutToken
        })
      });
      const paymentData = await paymentResponse.json();
      if (!paymentResponse.ok) {
        if (typeof orderData.order.trackingUrl === "string") {
          window.location.href = `${orderData.order.trackingUrl}&paymentError=1`;
          return;
        }
        throw new Error(paymentData?.error?.message ?? "Unable to start payment");
      }
      clear();
      window.location.href = paymentData.payment.authorizationUrl;
    } catch (submissionError) {
      setState("error");
      setError(submissionError instanceof Error ? submissionError.message : "Checkout failed");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitCheckout(new FormData(event.currentTarget));
  }

  async function handleSubmitClick() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    await submitCheckout(new FormData(form));
  }

  if (items.length === 0) {
    return (
      <main className="container-page py-12">
        <h1 className="text-3xl font-semibold">Checkout</h1>
        <p className="mt-3 text-muted-foreground">Your cart is empty.</p>
        <Link href="/equipment/laptops" className={buttonVariants({ className: "mt-6" })}>
          Browse laptops
        </Link>
      </main>
    );
  }

  return (
    <main className="container-page py-12">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold">Checkout</h1>
        <p className="mt-2 text-muted-foreground">
          Submit rental details as a guest. Customer records are created securely in the backend.
        </p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-6">
          <section className="rounded-lg border bg-card p-5">
            <p className="text-xs font-semibold uppercase text-primary">Step 1</p>
            <h2 className="mt-1 text-lg font-semibold">Rental details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="startDate">Start date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(event) => setDates(event.target.value, returnDate)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="returnDate">Return date</Label>
                <Input
                  id="returnDate"
                  type="date"
                  value={returnDate}
                  onChange={(event) => setDates(startDate, event.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="purpose">Purpose</Label>
                <Select id="purpose" value={purpose} onChange={(event) => setPurpose(event.target.value)}>
                  <option>Training</option>
                  <option>CBT exams</option>
                  <option>Temporary staff</option>
                  <option>Event operations</option>
                  <option>Other</option>
                </Select>
              </div>
            </div>
          </section>

          <section className="rounded-lg border bg-card p-5">
            <p className="text-xs font-semibold uppercase text-primary">Step 2</p>
            <h2 className="mt-1 text-lg font-semibold">Customer details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="customerType">Customer type</Label>
                <Select
                  id="customerType"
                  name="customerType"
                  value={customerType}
                  disabled={Boolean(identityToken)}
                  onChange={(event) => {
                    setCustomerType(event.target.value as CustomerType);
                    resetIdentity();
                  }}
                  required
                >
                  <option value="INDIVIDUAL">Individual</option>
                  <option value="COMPANY">Company</option>
                  <option value="INSTITUTION">Institution</option>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  minLength={7}
                  maxLength={20}
                  pattern="\+?[0-9()\s-]+"
                  title="Enter a valid phone number using 7 to 15 digits."
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" autoComplete="email" required />
              </div>
            </div>
          </section>

          <CheckoutIdentitySection
            customerType={customerType}
            state={identityState}
            message={identityMessage}
            locked={Boolean(identityToken)}
            onVerify={() => void verifyIdentity()}
            onReset={resetIdentity}
            onIdentityFieldChange={handleIdentityFieldChange}
          />

          <section className="rounded-lg border bg-card p-5">
            <p className="text-xs font-semibold uppercase text-primary">Step 4</p>
            <h2 className="mt-1 text-lg font-semibold">Delivery details</h2>
            <div className="mt-4 grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="deliveryAddress">Delivery address</Label>
                <Textarea id="deliveryAddress" name="deliveryAddress" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" name="state" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" />
              </div>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-lg border bg-card p-5">
          <p className="text-xs font-semibold uppercase text-primary">Step 5</p>
          <h2 className="mt-1 text-lg font-semibold">Payment and order summary</h2>
          <div className="mt-4 grid gap-3 text-sm">
            {items.map((item) => {
              const itemKey = getCartItemKey(item);
              const priceLine = priceLinesBySlug.get(itemKey);
              const lineTotal = priceLine?.total ?? item.dailyRate * item.quantity * Math.max(1, rentalDays);
              const exceedsStock = item.availableQty !== undefined && item.quantity > item.availableQty;

              return (
                <div key={itemKey} className="grid gap-1">
                  <div className="flex justify-between gap-4">
                    <span>
                      {item.quantity} x {item.name}
                    </span>
                    <span className="font-medium">{formatNaira(lineTotal)}</span>
                  </div>
                  {exceedsStock ? (
                    <p className="text-xs leading-5 text-destructive">
                      {item.availableQty && item.availableQty > 0
                        ? `${item.availableQty} currently in stock; extra units will be reviewed.`
                        : "Currently out of stock; admin will review availability."}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
          {hasStockRequest ? (
            <div className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm leading-6 text-destructive">
              This order includes a quantity above current stock. Submit it as a stock request and ITShop will confirm
              availability, delivery timing, or close alternatives before release.
            </div>
          ) : null}
          <div className="mt-5 border-t pt-5">
            <div className="flex justify-between text-sm">
              <span>Rental days</span>
              <span>{activePriceQuote?.rentalDays ?? rentalDays}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span>Total quantity</span>
              <span>{activePriceQuote?.quantity ?? orderQuantity}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatNaira(activePriceQuote?.subtotal ?? 0)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span>Discount</span>
              <span>{formatNaira(activePriceQuote?.discount ?? 0)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span>Delivery estimate</span>
              <span>{formatNaira(activePriceQuote?.deliveryFeeEstimate ?? 0)}</span>
            </div>
            <div className="mt-3 flex justify-between border-t pt-3 text-xl font-semibold">
              <span>Validated total</span>
              <span>{activePriceQuote ? formatNaira(activePriceQuote.total) : "Checking..."}</span>
            </div>
            {effectivePricingState === "loading" ? (
              <p className="mt-3 text-xs text-muted-foreground">Checking pricing rules...</p>
            ) : null}
            {effectivePricingError ? <p className="mt-3 text-sm text-destructive">{effectivePricingError}</p> : null}
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Security deposit is reviewed by admin and is not included by default.
            </p>
          </div>
          <div className="mt-5 grid gap-3">
            <div className="grid gap-1">
              <p className="text-sm font-medium">Payment method</p>
              <p className="text-sm text-muted-foreground">Secure online payment with Paystack</p>
            </div>
            <label className="flex items-start gap-3 text-sm">
              <input name="agreementAccepted" type="checkbox" className="mt-1" required />
              <span>
                I accept the{" "}
                <Link href="/terms-and-conditions" className="text-primary underline">
                  terms and conditions
                </Link>
                {" "}and{" "}
                <Link href="/rental-agreement" className="text-primary underline">
                  rental agreement
                </Link>
                .
              </span>
            </label>
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <Button
              type="button"
              onClick={handleSubmitClick}
              disabled={
                state === "submitting" ||
                effectivePricingState !== "ready" ||
                rentalDays <= 0 ||
                !identityToken
              }
            >
              {state === "submitting" ? <Loader2 className="animate-spin" aria-hidden /> : null}
              {hasStockRequest ? "Pay now and submit stock request" : "Pay now"}
            </Button>
          </div>
        </aside>
      </form>
    </main>
  );
}
