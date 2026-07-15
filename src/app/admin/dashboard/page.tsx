import {
  ArrowRight,
  Banknote,
  Boxes,
  CheckCircle2,
  ClipboardList,
  FileClock,
  Laptop,
  PackageCheck,
  RotateCcw,
  ShoppingBag,
  TriangleAlert,
  Truck
} from "lucide-react";
import Link from "next/link";

import { AdminShell } from "@/components/admin/admin-shell";
import { StatCard } from "@/components/admin/stat-card";
import { requireAdminPage } from "@/lib/server/auth/page";
import { getDashboardSummary } from "@/lib/server/modules/dashboard/dashboard.service";

const quickActions = [
  {
    href: "/admin/orders",
    title: "Review orders",
    description: "Check new requests, payment state, and rental dates.",
    icon: ClipboardList
  },
  {
    href: "/admin/products/new",
    title: "Add a product",
    description: "Publish equipment with pricing, stock, and images.",
    icon: Laptop
  },
  {
    href: "/admin/documents",
    title: "Verify documents",
    description: "Resolve customer identity files awaiting review.",
    icon: FileClock
  },
  {
    href: "/admin/inventory",
    title: "Check inventory",
    description: "Keep available and rented quantities accurate.",
    icon: Boxes
  }
];

export default async function AdminDashboardPage() {
  const session = await requireAdminPage();
  const summary = await getDashboardSummary();

  return (
    <AdminShell session={session}>
      <div>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-primary">Operations overview</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome back, {session.name.split(" ")[0]}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Start with pending orders, documents, and returns, then review inventory and revenue.
            </p>
          </div>
          <Link href="/admin/orders" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Open order queue
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <section className="mt-8" aria-labelledby="dashboard-orders-heading">
          <div className="flex items-center justify-between">
            <h2 id="dashboard-orders-heading" className="text-lg font-semibold">Orders and rentals</h2>
            <span className="text-xs text-muted-foreground">Live operational totals</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total orders" value={summary.totalOrders} icon={ShoppingBag} />
            <StatCard label="Pending orders" value={summary.pendingOrders} icon={ClipboardList} tone="warning" />
            <StatCard label="Paid orders" value={summary.paidOrders} icon={CheckCircle2} tone="success" />
            <StatCard label="Active rentals" value={summary.activeRentals} icon={PackageCheck} tone="info" />
          </div>
        </section>

        <section className="mt-8" aria-labelledby="dashboard-attention-heading">
          <h2 id="dashboard-attention-heading" className="text-lg font-semibold">Inventory and attention</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard label="Due returns" value={summary.dueReturns} icon={RotateCcw} tone="warning" />
            <StatCard label="Overdue rentals" value={summary.overdueRentals} icon={TriangleAlert} tone="danger" />
            <StatCard label="Pending documents" value={summary.pendingDocuments} icon={FileClock} tone="warning" />
            <StatCard label="Available inventory" value={summary.availableInventory} icon={Boxes} tone="success" />
            <StatCard label="Rented inventory" value={summary.rentedInventory} icon={Truck} tone="info" />
            <StatCard label="Revenue" value={summary.revenue} icon={Banknote} tone="success" currency />
          </div>
        </section>

        <section className="mt-9 border-t pt-8" aria-labelledby="dashboard-actions-heading">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Common tasks</p>
            <h2 id="dashboard-actions-heading" className="mt-2 text-xl font-semibold">Quick actions</h2>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="group rounded-2xl border bg-[#fbfcfb] p-5 transition hover:border-primary/30 hover:bg-secondary/35"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                  <action.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold">{action.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{action.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Open
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
