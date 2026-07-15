"use client";

import {
  CheckCircle2,
  Loader2,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type IdentityUiState =
  | "idle"
  | "verifying"
  | "verified"
  | "manual"
  | "error";

export function CheckoutIdentitySection({
  customerType,
  state,
  message,
  locked,
  onVerify,
  onReset,
  onIdentityFieldChange,
}: {
  customerType: "INDIVIDUAL" | "COMPANY" | "INSTITUTION";
  state: IdentityUiState;
  message: string;
  locked: boolean;
  onVerify: () => void;
  onReset: () => void;
  onIdentityFieldChange: () => void;
}) {
  const individual = customerType === "INDIVIDUAL";

  return (
    <section className="rounded-lg border bg-card p-5">
      <div className="flex items-start gap-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
          <ShieldCheck className="h-5 w-5" aria-hidden />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-primary">Step 3</p>
          <h2 className="mt-1 text-lg font-semibold">Identity and documents</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {individual
              ? "Verify your NIN record, then upload the NIN slip or card for ITShop review."
              : "Organisation rentals are reviewed manually. Provide the representative and supporting documents."}
          </p>
        </div>
      </div>

      {individual ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="firstName">First name</Label>
            <Input
              id="firstName"
              name="firstName"
              autoComplete="given-name"
              readOnly={locked}
              onChange={onIdentityFieldChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="middleName">Middle name</Label>
            <Input
              id="middleName"
              name="middleName"
              autoComplete="additional-name"
              readOnly={locked}
              onChange={onIdentityFieldChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lastName">Last name</Label>
            <Input
              id="lastName"
              name="lastName"
              autoComplete="family-name"
              readOnly={locked}
              onChange={onIdentityFieldChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="dateOfBirth">Date of birth</Label>
            <Input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              readOnly={locked}
              onChange={onIdentityFieldChange}
              required
            />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="nin">National Identification Number (NIN)</Label>
            <Input
              id="nin"
              name="nin"
              type={locked ? "password" : "text"}
              inputMode="numeric"
              autoComplete="off"
              minLength={11}
              maxLength={11}
              pattern="[0-9]{11}"
              title="Enter your 11-digit NIN"
              readOnly={locked}
              onChange={onIdentityFieldChange}
              required
            />
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="companyName">Legal organisation name</Label>
            <Input
              id="companyName"
              name="companyName"
              readOnly={locked}
              onChange={onIdentityFieldChange}
              required
            />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="registrationNumber">
              Registration or RC number
            </Label>
            <Input
              id="registrationNumber"
              name="registrationNumber"
              readOnly={locked}
              onChange={onIdentityFieldChange}
            />
            <p className="text-xs text-muted-foreground">
              Optional for institutions that do not have a standard CAC number.
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="representativeFirstName">
              Representative first name
            </Label>
            <Input
              id="representativeFirstName"
              name="representativeFirstName"
              readOnly={locked}
              onChange={onIdentityFieldChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="representativeLastName">
              Representative last name
            </Label>
            <Input
              id="representativeLastName"
              name="representativeLastName"
              readOnly={locked}
              onChange={onIdentityFieldChange}
              required
            />
          </div>
        </div>
      )}

      <label className="mt-5 flex items-start gap-3 rounded-md border bg-secondary/40 p-3 text-sm leading-6">
        <input
          name="identityConsent"
          type="checkbox"
          className="mt-1"
          disabled={locked}
          required
        />
        <span>
          I consent to ITShop processing these identity details for rental
          verification{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-primary underline"
          >
            privacy policy
          </Link>
          .
        </span>
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {locked ? (
          <Button type="button" variant="outline" onClick={onReset}>
            Change identity details
          </Button>
        ) : (
          <Button
            type="button"
            onClick={onVerify}
            disabled={state === "verifying"}
          >
            {state === "verifying" ? (
              <Loader2 className="animate-spin" aria-hidden />
            ) : (
              <ShieldCheck aria-hidden />
            )}
            {individual ? "Verify identity" : "Continue with manual review"}
          </Button>
        )}
        {state === "verified" ? (
          <p className="flex items-center gap-2 text-sm font-medium text-[#166534]">
            <CheckCircle2 className="h-4 w-4" /> NIN record matched
          </p>
        ) : null}
        {state === "manual" ? (
          <p className="flex items-center gap-2 text-sm font-medium text-[#7a4a00]">
            <TriangleAlert className="h-4 w-4" /> Manual document review
            required
          </p>
        ) : null}
      </div>
      {message ? (
        <p
          className={`mt-3 text-sm leading-6 ${state === "error" ? "text-destructive" : "text-muted-foreground"}`}
        >
          {message}
        </p>
      ) : null}

      {locked ? (
        <div className="mt-5 border-t pt-5">
          {individual ? (
            <div className="grid gap-2">
              <Label htmlFor="ninDocument">NIN slip or card</Label>
              <Input
                id="ninDocument"
                name="ninDocument"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                required
              />
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="registrationDocument">
                  Registration evidence
                </Label>
                <Input
                  id="registrationDocument"
                  name="registrationDocument"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="authorizationLetter">
                  Authorization letter
                </Label>
                <Input
                  id="authorizationLetter"
                  name="authorizationLetter"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="representativeId">Representative ID</Label>
                <Input
                  id="representativeId"
                  name="representativeId"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  required
                />
              </div>
            </div>
          )}
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            PDF, JPG, PNG or WebP. Maximum 8MB per file.
          </p>
        </div>
      ) : null}
    </section>
  );
}
