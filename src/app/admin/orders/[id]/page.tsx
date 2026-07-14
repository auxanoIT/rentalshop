import { reviewIdentityAction, updateOrderAction } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { requireAdminPage } from "@/lib/server/auth/page";
import { hasDatabaseUrl } from "@/lib/server/db/prisma";
import { orderStatuses, paymentStatuses } from "@/lib/server/modules/orders/order.status";
import { getAdminOrder } from "@/lib/server/modules/orders/order.service";
import { getTrackingUrl } from "@/lib/server/modules/orders/tracking.service";
import { formatNaira } from "@/lib/utils";

type AdminOrderDetail = {
  id?: string;
  reference: string;
  status: string;
  paymentStatus: string;
  trackingToken?: string;
  total?: unknown;
  adminNotes?: string | null;
  customer?: { name?: string | null; email?: string | null; phone?: string | null } | null;
  items?: Array<{
    id: string;
    quantity: number;
    subtotal: unknown;
    variant?: { name?: string | null; product?: { name?: string | null } | null } | null;
  }>;
  payments?: Array<{ id: string; method: string; status: string; amount: unknown; reference: string }>;
  documents?: Array<{ id: string; documentType: string; reviewStatus: string; fileName: string; signedUrl?: string }>;
  identityVerification?: {
    id: string;
    method: string;
    status: string;
    ninLast4?: string | null;
    firstNameMatch?: boolean | null;
    lastNameMatch?: boolean | null;
    dateOfBirthMatch?: boolean | null;
    providerReference?: string | null;
    failureCategory?: string | null;
    consentAt: Date | string;
    verifiedAt?: Date | string | null;
    reviewedAt?: Date | string | null;
    adminNote?: string | null;
    reviewedByAdmin?: { name?: string | null } | null;
  } | null;
  delivery?: { status: string; address: string; scheduledAt?: Date | string | null } | null;
  returnRecord?: { status: string; dueDate: Date | string; damageFee?: unknown } | null;
  timelineEvents?: Array<{
    id: string;
    title: string;
    body?: string | null;
    visibility: string;
    occurredAt: Date | string;
  }>;
};

export default async function AdminOrderDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ error?: string; saved?: string; identitySaved?: string }>;
}) {
  const session = await requireAdminPage();
  const { id } = await params;
  const [order, query] = await Promise.all([
    getAdminOrder(id) as Promise<AdminOrderDetail>,
    searchParams ? searchParams : Promise.resolve({} as { error?: string; saved?: string; identitySaved?: string })
  ]);
  const databaseReady = hasDatabaseUrl();
  const updateAction = updateOrderAction.bind(null, id);
  const trackingUrl = order.trackingToken ? getTrackingUrl(order.reference, order.trackingToken) : null;

  return (
    <AdminShell session={session}>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-semibold">Order {order.reference}</h2>
        <Badge variant="outline">{order.status}</Badge>
      </div>
      {query.saved ? (
        <div className="mt-4 rounded-md border border-[#b8e2c7] bg-[#edfdf3] px-4 py-3 text-sm text-[#166534]">
          Order updated.
        </div>
      ) : null}
      {query.identitySaved ? (
        <div className="mt-4 rounded-md border border-[#b8e2c7] bg-[#edfdf3] px-4 py-3 text-sm text-[#166534]">
          Identity review updated.
        </div>
      ) : null}
      {query.error === "database" ? (
        <div className="mt-4 rounded-md border border-[#f0d48a] bg-[#fff9e8] px-4 py-3 text-sm text-[#6f4a00]">
          Order changes require a configured Neon database.
        </div>
      ) : null}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold">Customer</h3>
              <div className="mt-2 grid gap-1 text-sm text-muted-foreground">
                <p>{order.customer?.name ?? "Demo customer"}</p>
                {order.customer?.email ? <p>{order.customer.email}</p> : null}
                {order.customer?.phone ? <p>{order.customer.phone}</p> : null}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold">Items</h3>
              <div className="mt-3 grid gap-3 text-sm">
                {order.items?.length ? (
                  order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0">
                      <div>
                        <p className="font-medium">{item.variant?.product?.name ?? item.variant?.name ?? "Rental item"}</p>
                        <p className="text-muted-foreground">Qty {item.quantity}</p>
                      </div>
                      <p>{formatNaira(Number(item.subtotal))}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground">Order items appear here after database records exist.</p>
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="grid gap-4 p-5 text-sm md:grid-cols-2">
              <div>
                <h3 className="font-semibold">Payments</h3>
                <div className="mt-2 grid gap-1 text-muted-foreground">
                  {order.payments?.length ? (
                    order.payments.map((payment) => (
                      <p key={payment.id}>
                        {payment.method} - {payment.status} - {formatNaira(Number(payment.amount))}
                      </p>
                    ))
                  ) : (
                    <p>No payment record yet.</p>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Documents</h3>
                <div className="mt-2 grid gap-1 text-muted-foreground">
                  {order.documents?.length ? (
                    order.documents.map((document) => (
                      <div key={document.id} className="flex flex-wrap items-center gap-2">
                        <span>{document.documentType} - {document.reviewStatus}</span>
                        {document.signedUrl ? (
                          <a className="font-medium text-primary underline" href={document.signedUrl} target="_blank" rel="noreferrer">
                            View
                          </a>
                        ) : null}
                      </div>
                    ))
                  ) : (
                    <p>No documents uploaded yet.</p>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Delivery</h3>
                <p className="mt-2 text-muted-foreground">
                  {order.delivery ? `${order.delivery.status} - ${order.delivery.address}` : "Not scheduled"}
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Return</h3>
                <p className="mt-2 text-muted-foreground">
                  {order.returnRecord ? `${order.returnRecord.status} - due ${new Date(order.returnRecord.dueDate).toLocaleDateString("en-NG")}` : "No return record"}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">Identity verification</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Automated identity matching and the uploaded documents are separate checks.
                  </p>
                </div>
                <Badge
                  variant={
                    order.identityVerification?.status === "ADMIN_APPROVED"
                      ? "success"
                      : order.identityVerification?.status === "REJECTED"
                        ? "destructive"
                        : "warning"
                  }
                >
                  {order.identityVerification?.status ?? "NOT SUBMITTED"}
                </Badge>
              </div>
              {order.paymentStatus === "PAID" && order.identityVerification?.status !== "ADMIN_APPROVED" ? (
                <div className="mt-4 rounded-md border border-[#f0d48a] bg-[#fff9e8] p-3 text-sm text-[#6f4a00]">
                  Payment is confirmed, but identity review is still pending. Do not schedule delivery yet.
                </div>
              ) : null}
              {order.paymentStatus === "REFUND_PENDING" ? (
                <div className="mt-4 rounded-md border border-[#fecdd3] bg-[#fff1f2] p-3 text-sm text-[#9f1239]">
                  Identity was rejected after payment. Complete the refund in Paystack, then mark the payment as refunded.
                </div>
              ) : null}
              {order.identityVerification ? (
                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <div><span className="text-muted-foreground">Method</span><p className="font-medium">{order.identityVerification.method.replace(/_/g, " ")}</p></div>
                  <div><span className="text-muted-foreground">NIN</span><p className="font-medium">{order.identityVerification.ninLast4 ? `*******${order.identityVerification.ninLast4}` : "Not collected"}</p></div>
                  <div><span className="text-muted-foreground">Provider reference</span><p className="break-all font-medium">{order.identityVerification.providerReference ?? "-"}</p></div>
                  <div><span className="text-muted-foreground">First name match</span><p className="font-medium">{order.identityVerification.firstNameMatch == null ? "Manual" : order.identityVerification.firstNameMatch ? "Yes" : "No"}</p></div>
                  <div><span className="text-muted-foreground">Last name match</span><p className="font-medium">{order.identityVerification.lastNameMatch == null ? "Manual" : order.identityVerification.lastNameMatch ? "Yes" : "No"}</p></div>
                  <div><span className="text-muted-foreground">Date of birth match</span><p className="font-medium">{order.identityVerification.dateOfBirthMatch == null ? "Manual" : order.identityVerification.dateOfBirthMatch ? "Yes" : "No"}</p></div>
                  {order.identityVerification.failureCategory ? (
                    <div className="sm:col-span-2 lg:col-span-3"><span className="text-muted-foreground">Review reason</span><p className="font-medium">{order.identityVerification.failureCategory.replace(/_/g, " ")}</p></div>
                  ) : null}
                </div>
              ) : (
                <p className="mt-4 text-sm text-muted-foreground">This is an older order without an identity verification record.</p>
              )}
              {order.identityVerification ? (
                <form action={reviewIdentityAction.bind(null, id)} className="mt-5 grid gap-3 border-t pt-5 md:grid-cols-[220px_1fr_auto]">
                  <Select name="identityAction" defaultValue="APPROVE">
                    <option value="APPROVE">Approve identity</option>
                    <option value="REQUEST_RESUBMISSION">Request resubmission</option>
                    <option value="REJECT">Reject and flag refund</option>
                  </Select>
                  <Textarea name="identityAdminNote" placeholder="Review note for this decision" defaultValue={order.identityVerification.adminNote ?? ""} />
                  <Button type="submit" disabled={!databaseReady}>Save identity review</Button>
                </form>
              ) : null}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold">Customer tracking</h3>
              {trackingUrl ? (
                <>
                  <p className="mt-2 break-all rounded-md bg-secondary p-3 font-mono text-xs">{trackingUrl}</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    This private link lets the customer track the order without creating an account.
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">Tracking link appears for database-backed orders.</p>
              )}
              <div className="mt-5 grid gap-4">
                {order.timelineEvents?.length ? (
                  order.timelineEvents.map((event) => (
                    <div key={event.id} className="border-l-2 border-primary pl-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium">{event.title}</p>
                        <Badge variant="outline">{event.visibility}</Badge>
                      </div>
                      {event.body ? <p className="mt-1 text-sm text-muted-foreground">{event.body}</p> : null}
                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(event.occurredAt).toLocaleString("en-NG")}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No timeline events yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        <form action={updateAction} className="grid h-fit gap-4 rounded-lg border bg-card p-5">
          <h3 className="font-semibold">Update order</h3>
          <Select name="status" defaultValue={order.status}>
            {orderStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </Select>
          <Select name="paymentStatus" defaultValue={order.paymentStatus}>
            {paymentStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </Select>
          <Textarea name="adminNotes" placeholder="Admin notes" defaultValue={order.adminNotes ?? ""} />
          <Button type="submit" disabled={!databaseReady}>
            Save order
          </Button>
        </form>
      </div>
    </AdminShell>
  );
}
