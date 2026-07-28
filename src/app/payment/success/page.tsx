import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getTrackingUrlByReference } from "@/lib/server/modules/orders/tracking.service";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Payment Success | ITShop Equipment Leasing",
  description: "Rental payment or order submission success.",
  path: "/payment/success",
  noIndex: true
});

export default async function PaymentSuccessPage({
  searchParams
}: {
  searchParams: Promise<{ reference?: string; track?: string; trxref?: string; paystackReference?: string }>;
}) {
  const params = await searchParams;
  const reference = params.reference ?? params.paystackReference ?? params.trxref;
  const trackingUrl =
    params.track ??
    (reference ? await getTrackingUrlByReference(reference) : null) ??
    null;

  return (
    <main className="container-page py-16">
      <div className="max-w-2xl rounded-lg border bg-card p-6">
        <p className="text-sm font-semibold text-primary">Order received</p>
        <h1 className="mt-2 text-3xl font-semibold">Your rental request is being processed</h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          We are confirming payment, documents, inventory, delivery, and deposit details before fulfilment.
        </p>
        {reference ? (
          <p className="mt-4 rounded-md bg-secondary p-3 font-mono text-sm">Reference: {reference}</p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          {trackingUrl ? (
            <Button asChild>
              <Link href={trackingUrl}>Track your rental</Link>
            </Button>
          ) : null}
          <Button asChild variant={trackingUrl ? "outline" : "default"}>
            <Link href="/equipment/laptops">Browse laptops</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
