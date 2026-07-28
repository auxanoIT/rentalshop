import { CheckCircle2, Clock3, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { TrackingPayButton } from "@/components/checkout/tracking-pay-button";
import { getPublicTrackedOrder, getTrackingUrl } from "@/lib/server/modules/orders/tracking.service";
import { buildMetadata } from "@/lib/seo";
import { formatNaira } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Track Your Rental | ITShop Equipment Leasing",
  description: "Track your ITShop rental request, document review, delivery, rental period, and return status.",
  path: "/track",
  noIndex: true
});

function formatDate(value?: Date | string | null) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}

function formatDateTime(value?: Date | string | null) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

function getRemainingDays(returnDate: Date | string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(returnDate);
  due.setHours(0, 0, 0, 0);
  return Math.ceil((due.getTime() - today.getTime()) / 86_400_000);
}

function statusLabel(status: string) {
  return status.replace(/_/g, " ").toLowerCase();
}

function identityStatusLabel(status?: string | null) {
  switch (status) {
    case "VERIFIED":
    case "MANUAL_REVIEW":
      return "details received";
    case "ADMIN_APPROVED":
      return "approved";
    case "REJECTED":
      return "action required";
    case "PENDING":
      return "processing";
    default:
      return statusLabel(status ?? "not submitted");
  }
}

export default async function TrackOrderPage({
  params,
  searchParams
}: {
  params: Promise<{ reference: string }>;
  searchParams?: Promise<{ token?: string }>;
}) {
  const { reference } = await params;
  const query = searchParams ? await searchParams : {};
  if (!query.token) notFound();

  const order = await getPublicTrackedOrder(decodeURIComponent(reference), query.token);
  if (!order) notFound();

  const firstItem = order.items[0];
  const firstImage = firstItem?.variant.product.images.sort((a, b) => a.sortOrder - b.sortOrder)[0];
  const remainingDays = getRemainingDays(order.returnDate);
  const rentalProgress =
    order.rentalDays > 0
      ? Math.min(100, Math.max(0, ((order.rentalDays - Math.max(remainingDays, 0)) / order.rentalDays) * 100))
      : 0;
  const trackingUrl = getTrackingUrl(order.reference, order.trackingToken);

  return (
    <main className="container-page py-10">
      <section className="grid gap-6 rounded-lg border bg-card p-5 shadow-sm lg:grid-cols-[1fr_360px]">
        <div>
          <Badge variant="success">Secure tracking link</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight">Track rental {order.reference}</h1>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Follow your rental request, payment, delivery, rental duration, and return progress.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Order", value: statusLabel(order.status), icon: CheckCircle2 },
              { label: "Identity", value: identityStatusLabel(order.identityVerification?.status), icon: ShieldCheck },
              { label: "Payment", value: statusLabel(order.paymentStatus), icon: ShieldCheck },
              { label: "Delivery", value: statusLabel(order.delivery?.status ?? "not ready"), icon: Truck },
              { label: "Return", value: statusLabel(order.returnRecord?.status ?? "not due"), icon: PackageCheck }
            ].map((item) => (
              <div key={item.label} className="rounded-md border bg-background p-4">
                <item.icon className="h-5 w-5 text-primary" aria-hidden />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{item.label}</p>
                <p className="mt-1 capitalize">{item.value}</p>
              </div>
            ))}
          </div>
          {order.paymentStatus === "PAID" && order.identityVerification?.status !== "ADMIN_APPROVED" ? (
            <div className="mt-4 rounded-md border border-[#f0d48a] bg-[#fff9e8] p-3 text-sm leading-6 text-[#6f4a00]">
              Payment is confirmed. We will contact you if any additional information is needed before delivery.
            </div>
          ) : null}
          {order.paymentStatus === "REFUND_PENDING" ? (
            <div className="mt-4 rounded-md border border-[#fecdd3] bg-[#fff1f2] p-3 text-sm leading-6 text-[#9f1239]">
              This order requires a refund after identity review. ITShop will complete the refund manually and update this page.
            </div>
          ) : null}
        </div>

        <aside className="rounded-lg bg-primary p-5 text-primary-foreground">
          <p className="text-sm text-white/75">Rental period</p>
          <div className="mt-4 grid gap-3 text-sm">
            <div className="flex justify-between gap-3">
              <span>Start date</span>
              <strong>{formatDate(order.rentalStartDate)}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span>Return date</span>
              <strong>{formatDate(order.returnDate)}</strong>
            </div>
            <div className="flex justify-between gap-3 border-t border-white/20 pt-3">
              <span>Remaining</span>
              <strong>
                {remainingDays > 1
                  ? `${remainingDays} days`
                  : remainingDays === 1
                    ? "Due tomorrow"
                    : remainingDays === 0
                      ? "Due today"
                      : `${Math.abs(remainingDays)} days overdue`}
              </strong>
            </div>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-white" style={{ width: `${rentalProgress}%` }} />
          </div>
        </aside>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="rounded-lg border bg-card p-5">
          <div className="flex items-center gap-3">
            <Clock3 className="h-5 w-5 text-primary" aria-hidden />
            <h2 className="text-2xl font-semibold">Order timeline</h2>
          </div>
          <div className="mt-6 grid gap-5">
            {order.timelineEvents.length ? (
              order.timelineEvents.map((event, index) => (
                <div key={event.id} className="grid grid-cols-[28px_1fr] gap-4">
                  <div className="relative flex justify-center">
                    <span className="mt-1 h-4 w-4 rounded-full bg-primary" />
                    {index < order.timelineEvents.length - 1 ? (
                      <span className="absolute top-6 h-[calc(100%+8px)] w-px bg-border" />
                    ) : null}
                  </div>
                  <div>
                    <p className="font-semibold">{event.title}</p>
                    {event.body ? <p className="mt-1 leading-6 text-muted-foreground">{event.body}</p> : null}
                    <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(event.occurredAt)}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">Timeline updates will appear here once admin reviews the order.</p>
            )}
          </div>
        </div>

        <aside className="grid h-fit gap-4">
          <div className="rounded-lg border bg-card p-5">
            <h2 className="font-semibold">Rental item</h2>
            <div className="mt-4 flex gap-4">
              {firstImage ? (
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image src={firstImage.url} alt={firstImage.alt} fill className="object-cover" sizes="80px" />
                </div>
              ) : null}
              <div>
                <p className="font-medium">{firstItem?.variant.product.name ?? "Rental equipment"}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Qty {firstItem?.quantity ?? 1} / {order.rentalDays} days
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-5">
            <h2 className="font-semibold">Order summary</h2>
            <div className="mt-4 grid gap-2 text-sm">
              <div className="flex justify-between gap-3">
                <span>Subtotal</span>
                <span>{formatNaira(Number(order.subtotal))}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span>Discount</span>
                <span>{formatNaira(Number(order.discount))}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span>Delivery estimate</span>
                <span>{formatNaira(Number(order.deliveryFeeEstimate))}</span>
              </div>
              <div className="flex justify-between gap-3 border-t pt-2 font-semibold">
                <span>Total</span>
                <span>{formatNaira(Number(order.total))}</span>
              </div>
            </div>
            {["PENDING", "FAILED"].includes(order.paymentStatus) ? (
              <div className="mt-4 border-t pt-4">
                <TrackingPayButton orderId={order.id} checkoutToken={order.trackingToken} />
              </div>
            ) : null}
          </div>

          <div className="rounded-lg border bg-card p-5">
            <h2 className="font-semibold">Private link</h2>
            <p className="mt-2 break-all text-xs leading-5 text-muted-foreground">{trackingUrl}</p>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Keep this link private. It gives access to this order tracking page without an account.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
