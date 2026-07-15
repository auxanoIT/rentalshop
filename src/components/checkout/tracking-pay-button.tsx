"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function TrackingPayButton({ orderId, checkoutToken }: { orderId: string; checkoutToken: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function pay() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/payments/paystack/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, checkoutToken })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message ?? "Unable to start payment");
      window.location.href = result.payment.authorizationUrl;
    } catch (paymentError) {
      setError(paymentError instanceof Error ? paymentError.message : "Unable to start payment");
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-2">
      <Button type="button" onClick={() => void pay()} disabled={loading}>
        {loading ? <Loader2 className="animate-spin" aria-hidden /> : null}
        Pay now with Paystack
      </Button>
      {error ? <p className="text-xs leading-5 text-destructive">{error}</p> : null}
    </div>
  );
}
