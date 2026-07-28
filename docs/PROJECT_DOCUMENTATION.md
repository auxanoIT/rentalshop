# ITShop Equipment Leasing: Project Documentation and How-To Guide

Last verified against the repository: 15 July 2026.

## 1. Project overview

ITShop Equipment Leasing is a rental-commerce application for `rent.itshop.ng`. Customers can browse rentable IT equipment, calculate a rental price, add products to a cart, verify their identity, upload supporting documents, pay through Paystack, and follow the order through a private tracking link. Staff use the protected admin area to manage the catalogue and fulfilment lifecycle.

The application is designed for guest checkout. It does not create customer login accounts. A cryptographically random token in each tracking URL protects access to the customer's order view.

### Main capabilities

- Public equipment catalogue, product detail pages, cart, and rental estimator.
- Quantity- and duration-aware pricing with bulk rules.
- Individual NIN lookup through Dojah.
- Manual company/institution verification with supporting documents.
- Private, direct-to-R2 identity-document uploads.
- Guest order creation and Paystack checkout.
- Token-protected customer order tracking and timeline.
- Transactional order, status, and return-reminder emails through Resend.
- Admin management of products, categories, pricing, inventory, customers, orders, documents, payments, deliveries, returns, enquiries, and special requests.
- Sanity-managed SEO pages, guides, policies, FAQs, homepage content, testimonials, and lead magnets.
- Search-engine metadata, structured data, sitemap, robots rules, and purpose-built landing pages.

### What works without external services

The built-in catalogue and many public pages render without a database or CMS. Admin list pages may return empty/demo states. The following operations require configuration:

| Operation | Required service |
| --- | --- |
| Persist products, inventory, customers, and orders | PostgreSQL through `DATABASE_URL` |
| Complete a real production payment | Paystack |
| Upload identity files in production | Cloudflare R2 |
| Perform live NIN lookup | Dojah |
| Send transactional email | Resend |
| Edit/fetch CMS content | Sanity |

Development includes a mock Paystack success path and a mock private-upload path when credentials are absent. Production deliberately fails instead of mocking payment or identity document storage.

## 2. Architecture

```text
Browser
  |-- public and admin pages --------> Next.js App Router
  |-- JSON requests -----------------> Route Handlers (/api/*)
  |-- admin mutations --------------> Server Actions
  |-- identity file PUT ------------> Cloudflare R2 (signed URL)
                                          |
Next.js server                             | private objects
  |-- repositories/services ---------- PostgreSQL (Prisma / Neon)
  |-- content queries ---------------- Sanity
  |-- identity lookup ---------------- Dojah
  |-- payment initialization --------- Paystack
  |-- transactional messages --------- Resend
```

The code separates transport from business rules:

- `src/app` contains pages, layouts, metadata routes, API route handlers, and admin server actions.
- `src/components` contains storefront, checkout, rental, SEO, admin, and UI components.
- `src/lib/server/modules` contains domain services and repositories.
- `src/lib/client` contains browser API helpers, React Query setup, and Zustand stores.
- `src/lib/catalog.ts` contains launch catalogue fallback data.
- `src/lib/policies.ts` contains policy fallback content.
- `src/sanity` contains CMS schemas and helpers.
- `prisma` contains the database schema, migrations, and seed script.
- `emails` contains React Email templates.
- `public` contains local images, logos, and other static assets.

Route handlers use a shared error wrapper and validate inputs with Zod. Admin APIs and server actions check the admin session on the server. Domain services contain pricing, identity, payment, notification, order, and fulfilment logic.

## 3. Technology stack

| Layer | Technology |
| --- | --- |
| Web framework | Next.js 16 App Router |
| UI | React 19, Tailwind CSS 4, Radix Slot, Lucide icons |
| Language | TypeScript |
| Client state | Zustand and TanStack Query |
| Validation | Zod |
| Database | PostgreSQL (production target: Neon) |
| ORM | Prisma 6 |
| Content | Sanity |
| Object storage | Cloudflare R2 (S3-compatible API) |
| Identity | Dojah NIN API plus manual review |
| Payments | Paystack |
| Email | Resend and React Email |
| Authentication | Signed JWT in an httpOnly admin cookie |
| Hosting/scheduling | Vercel and Vercel Cron |

## 4. Local setup

### Prerequisites

- Node.js 20.9.0 or newer (the installed Next.js version requires it).
- npm.
- A PostgreSQL database for checkout and persistent admin data.
- Optional sandbox/development accounts for R2, Dojah, Paystack, Resend, and Sanity.

On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.

### First-time installation

From the repository root:

```powershell
npm.cmd install
Copy-Item .env.example .env
```

Edit `.env`, at minimum setting:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
DIRECT_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
ADMIN_SESSION_SECRET=use-a-random-secret-of-at-least-32-characters
ADMIN_SEED_EMAIL=admin@example.com
ADMIN_SEED_PASSWORD=replace-this-password
DOJAH_IDENTITY_HASH_SECRET=use-a-different-random-secret-of-at-least-32-characters
```

Then prepare and run the app:

```powershell
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run dev
```

Open:

- Storefront: `http://localhost:3000`
- Equipment: `http://localhost:3000/equipment`
- Admin login: `http://localhost:3000/admin/login`
- Sanity Studio route: `http://localhost:3000/studio`

`db:seed` is safe to rerun for its upserted records, but it updates the seeded admin's password hash to the current `ADMIN_SEED_PASSWORD`. Existing inventory units are not duplicated.

### Daily development

```powershell
npm.cmd run dev
```

Before handing off a change:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

There is currently no committed automated test suite. Use the manual QA checklist in section 17 in addition to lint, type checking, and a production build.

## 5. Environment variables

Keep real secrets in `.env` locally and in the deployment provider's environment settings. Never commit them. Variables beginning with `NEXT_PUBLIC_` are available to browser code and must not contain secrets.

### Application and database

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Absolute site origin used in metadata, callbacks, tracking URLs, and emails. Use `http://localhost:3000` locally. |
| `DATABASE_URL` | For persistence/checkout | Prisma runtime connection string. |
| `DIRECT_URL` | Recommended | Direct database connection for migration workflows, particularly with a pooled Neon runtime URL. |

Do not set `NODE_ENV` manually; Next.js and Vercel control it.

### Admin and scheduled jobs

| Variable | Required | Purpose |
| --- | --- | --- |
| `ADMIN_SESSION_SECRET` | Yes | Signs 8-hour admin JWT sessions; minimum 32 characters. |
| `BCRYPT_SALT_ROUNDS` | Recommended | Password hashing cost; defaults to `12`. |
| `CRON_SECRET` | Production cron | Authorizes the return-reminder endpoint; minimum 32 characters is recommended. |
| `ADMIN_SEED_NAME` | Seed only | Name for the bootstrap super-admin. |
| `ADMIN_SEED_EMAIL` | Seed only | Bootstrap admin email. |
| `ADMIN_SEED_PASSWORD` | Seed only | Bootstrap admin password. Replace the example before deployment. |

### Resend

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For email | Server-side Resend API key. |
| `RESEND_FROM_EMAIL` | For email | Verified sender, for example `ITShop Rentals <rentals@example.com>`. |
| `ADMIN_ALERT_EMAIL` | Recommended | Receives new-order and return-reminder alerts. |

### Paystack

| Variable | Required | Purpose |
| --- | --- | --- |
| `PAYSTACK_SECRET_KEY` | Production payment | Initializes transactions on the server. |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Reserved/configured | Public Paystack key. Current checkout initializes on the server. |
| `PAYSTACK_WEBHOOK_SECRET` | Production webhook | HMAC secret used to verify `x-paystack-signature`. Configure consistently with Paystack. |

### Dojah

| Variable | Required | Purpose |
| --- | --- | --- |
| `DOJAH_APP_ID` | For live NIN | Server-side Dojah application ID. |
| `DOJAH_SECRET_KEY` | For live NIN | Server-side secret key. |
| `DOJAH_BASE_URL` | For live NIN | Use `https://sandbox.dojah.io` in sandbox. |
| `DOJAH_IDENTITY_HASH_SECRET` | For identity flow | HMAC key for protected identity values/IP hashes; use a distinct 32+ character secret. |
| `DOJAH_VERIFICATION_ENABLED` | Optional | Set `true` to call Dojah. If unavailable/disabled, eligible requests enter manual review; a true identity mismatch does not fall back. |

### Cloudflare R2

| Variable | Required | Purpose |
| --- | --- | --- |
| `R2_ACCOUNT_ID` | Production uploads | Cloudflare account ID. |
| `R2_ACCESS_KEY_ID` | Production uploads | S3 API access key. |
| `R2_SECRET_ACCESS_KEY` | Production uploads | S3 API secret. |
| `R2_PUBLIC_BUCKET` | Product uploads | Public product image bucket; defaults to `itshop-public`. |
| `R2_PRIVATE_BUCKET` | Identity documents | Private bucket; defaults to `itshop-private`. |
| `R2_PUBLIC_BASE_URL` | Product uploads | Public/custom-domain base URL for generated product image URLs. |

### Sanity

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | For CMS | Sanity project ID. |
| `NEXT_PUBLIC_SANITY_DATASET` | For CMS | Dataset name; normally `production`. |
| `SANITY_API_READ_TOKEN` | For private dataset | Server read token. Public datasets may not require it for reads. |
| `SANITY_REVALIDATE_SECRET` | Production webhook | Authorizes Sanity cache revalidation requests. |

## 6. Database and seed data

The schema is in `prisma/schema.prisma`. Migrations are in `prisma/migrations` and Prisma CLI configuration is in `prisma.config.ts`.

### Common database commands

After changing `prisma/schema.prisma` in development:

```powershell
npm.cmd run db:migrate -- --name describe_your_change
npm.cmd run db:generate
```

To apply committed migrations in a production/CI release, run:

```powershell
npx.cmd prisma migrate deploy
```

To refresh seed records:

```powershell
npm.cmd run db:seed
```

### Seed contents

The seed script creates or updates:

- one active `SUPER_ADMIN` using the `ADMIN_SEED_*` variables;
- the default rental pricing rule;
- launch categories and products from `src/lib/catalog.ts`;
- a variant and initial inventory units for each active product;
- a default `business_contact` setting.

### Main data domains

| Domain | Prisma models |
| --- | --- |
| Staff/security | `AdminUser`, `AuditLog` |
| Catalogue | `Category`, `Product`, `ProductImage`, `ProductVariant`, `InventoryUnit`, `PricingRule` |
| Customer/order | `Customer`, `RentalOrder`, `RentalOrderItem` |
| Trust/payment | `IdentityVerification`, `CustomerDocument`, `Payment` |
| Fulfilment | `Delivery`, `ReturnRecord`, `OrderTimelineEvent`, `NotificationLog` |
| Leads/operations | `SpecialRequest`, `ContactSubmission`, `LeadCapture`, `BusinessSetting` |

Money values are stored as Prisma decimals. The application converts them to numbers at service/UI boundaries. Dates are stored as timestamps; return-reminder calculations use UTC day boundaries.

## 7. Storefront how-to

### Browse and rent equipment

1. Open `/equipment` or a category page such as `/equipment/laptops`.
2. Open a product to see images, specifications, availability, and rental rates.
3. Choose quantity and rental dates. The calculator requests a server-authoritative quote.
4. Add the product to the cart.
5. Review `/cart`, adjust quantities if needed, and continue to `/checkout`.

Cart state is kept in the browser with Zustand. The server recalculates pricing at checkout; client totals are never trusted as the final order amount.

### Pricing rules

The seeded defaults are:

- 7-day minimum for an order below 10 total units;
- 2-day minimum at 10 or more total units;
- 5% discount on every line in a bulk order;
- 183-day maximum standard rental period;
- no default delivery fee;
- no security deposit included in the calculated total.

Admins can change these values under `/admin/pricing-rules`. The service determines bulk status using total quantity across all cart items.

### Submit a special specification request

Request-only products and custom requirements use the special-request flow. Provide contact details, dates, quantity, budget/notes, and requested specifications. Staff review submissions under `/admin/special-requests`.

### Submit a contact enquiry

Use `/contact`. Submissions are stored in PostgreSQL when configured and are visible under `/admin/enquiries`.

## 8. Checkout, identity, and document how-to

Checkout requires a database, an accepted rental agreement, a valid price window, at least one cart item, and a prepared identity-verification session.

### Individual customer

1. Select `Individual` at checkout.
2. Enter first name, optional middle name, last name, date of birth, and the 11-digit NIN.
3. Accept identity-processing consent and choose **Confirm identity details**.
4. If Dojah is enabled, the server checks the returned name and date of birth. Customers must be at least 18.
5. Upload the NIN slip/card as PDF, JPEG, PNG, or WebP, no larger than 8 MB.
6. Complete contact, address, purpose, dates, and rental-agreement fields.
7. Choose **Pay now**.

A successful lookup means the submitted record matched; the uploaded document still receives final admin review. When the provider is unavailable or verification is intentionally disabled, the server creates an internal manual-review session and still permits immediate payment. A real mismatch or underage result is rejected when provider verification is enabled.

### Company or institution

1. Select `Company` or `Institution`.
2. Enter the legal organisation name, optional registration number, and representative's name.
3. Accept consent and choose **Confirm identity details**.
4. Upload all three required documents: registration evidence, authorization letter, and representative ID.
5. Complete the order and payment fields.

Organisation identity always starts in manual review.

### Document upload mechanics

1. The browser requests a five-minute signed PUT URL from `/api/identity-documents/presign`.
2. The browser sends the file directly to the private R2 bucket under `identity-staging/<verification-id>/`.
3. On order creation, the server checks object size and content type with `HeadObject`.
4. Accepted files are copied to `documents/identity/<verification-id>/` and the staging object is deleted.
5. Admin document views use short-lived signed GET URLs (five minutes by default).

An identity session lasts 20 minutes, is single-use, and allows at most six presign attempts. A customer who changes locked identity fields must restart verification.

### Stock requests

Checkout can accept a requested quantity above currently available stock. The interface labels it as a stock request; staff must confirm availability, delivery timing, or alternatives before fulfilment.

## 9. Payment and customer tracking how-to

### Paystack payment flow

1. Order creation persists the customer, order, items, delivery, return record, identity association, documents, and initial timeline.
2. Checkout sends the new order ID and private checkout token to `/api/payments/paystack/initiate`.
3. The server reserves an idempotent payment reference in the form `PS-<order-reference>`.
4. Paystack returns an authorization URL and the customer is redirected there.
5. Paystack calls `/api/payments/paystack/webhook` after payment.
6. A valid `charge.success` event marks the payment/order as paid.

Initialization is idempotent: an existing usable pending authorization URL is reused, and a paid order cannot be paid again. Never treat the browser success-page redirect alone as proof of payment; the signed webhook is authoritative.

With no Paystack secret in development, initialization marks the payment paid and redirects to the local success page. Production requires the secret.

### Track an order

The order confirmation contains a URL like:

```text
/track/REN-YYYYMMDD-XXXXXX?token=<random-token>
```

The page displays customer-visible status, items, payment, identity review, delivery/return details, and timeline events. Both reference and token must match. Staff should resend the original secure URL rather than sharing only the order reference.

### Customer status notifications

Changing an order to selected statuses generates customer-visible timeline events and emails: documents required, approved, ready for delivery, out for delivery, active rental, return due, closed, cancelled, and rejected. Notification logs prevent duplicate sends for the same status/key.

## 10. Admin how-to

### Sign in

1. Seed the database with `npm.cmd run db:seed`.
2. Open `/admin/login`.
3. Enter `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD`.

The server issues a signed, httpOnly, same-site cookie that expires after eight hours. `/admin/*` is protected by the app proxy, and sensitive APIs/server actions verify the session again.

### Dashboard

Use `/admin/dashboard` for operational counts and quick links. When no database is configured, parts of the admin UI may show demo or empty values; do not treat them as production data.

### Add a product

1. Go to `/admin/products/new`.
2. Choose a category and enter the product name, slug, descriptions, status, SEO fields, and rentable/sellable flags.
3. Add variant specifications and rates.
4. Add product image information or upload an image where the form supports it.
5. Save and verify the product on its public category route.

Public product uploads require the public R2 bucket and `R2_PUBLIC_BASE_URL`. Images are cached as immutable assets. Product/category GET APIs are public; create/update operations require an admin session.

### Manage categories and pricing

- `/admin/categories`: create categories and set `ACTIVE`, `REQUEST_ONLY`, `COMING_SOON`, or `HIDDEN`.
- `/admin/pricing-rules`: set single-unit/bulk minimum days, bulk threshold/discount, maximum days, and delivery fee.

After changing pricing, test one quantity below and one at/above the bulk threshold.

### Manage inventory

Use `/admin/inventory` to update serial number, condition, notes, and lifecycle status. Available states include available, reserved, out for delivery, rented, awaiting return, returned, under inspection, damaged, lost, and under maintenance.

Keep variant `availableQty` and unit-level inventory operationally consistent; the rental UI may use the variant quantity for availability while staff track physical assets by inventory unit.

### Review an order

1. Open `/admin/orders`, then choose the order.
2. Review customer/organisation information, quote, dates, purpose, payment, identity result, and uploaded documents.
3. Approve or reject identity documents in the identity-review control.
4. Add admin notes and update the order status.
5. Update payment, delivery, return, and inventory records as operations progress.

The service blocks movement into fulfilment statuses (`APPROVED`, `DEPOSIT_PENDING`, `READY_FOR_DELIVERY`, `OUT_FOR_DELIVERY`, and `ACTIVE_RENTAL`) until identity is `ADMIN_APPROVED`.

### Suggested order lifecycle

```text
UNDER_REVIEW
  -> DOCUMENTS_REQUIRED -> UNDER_REVIEW
  -> APPROVED
  -> READY_FOR_DELIVERY
  -> OUT_FOR_DELIVERY
  -> ACTIVE_RENTAL
  -> RETURN_DUE
  -> RETURNED_PENDING_INSPECTION
  -> CLOSED
```

Use `CANCELLED` when a valid request is withdrawn and `REJECTED` when it is not approved. `PAID` is a payment fact and does not by itself mean identity, stock, or delivery has been approved.

### Documents, payments, delivery, and returns

- `/admin/documents`: inspect a short-lived signed document URL and mark it pending, valid, invalid, or needing resubmission.
- `/admin/payments`: inspect provider/reference/amount and reconcile pending, paid, failed, manual-review, or refund states.
- `/admin/deliveries`: schedule and progress delivery from not-ready through delivered/failed.
- `/admin/returns`: schedule pickup and record receipt, inspection, clearance, damage, or loss.

Sensitive mutations write audit records when the database is available.

## 11. External service setup

### Neon/PostgreSQL

1. Create a PostgreSQL project/database.
2. Put the pooled runtime URL in `DATABASE_URL` if the provider recommends pooling.
3. Put the direct connection URL in `DIRECT_URL`.
4. Run `npx.cmd prisma migrate deploy` against production.
5. Set strong one-time seed credentials, run `npm.cmd run db:seed`, then rotate the seed password value or manage the admin directly.

Do not point local development at production unless that is explicitly intended.

### Cloudflare R2

Create two buckets: public product assets and private identity documents.

For the private bucket, add a CORS rule allowing:

- origins: `http://localhost:3000` and the production origin;
- method: `PUT`;
- request header: `Content-Type`.

Add an Object Lifecycle Rule that expires the prefix `identity-staging/` after one day. This removes abandoned uploads. Keep the private bucket non-public.

For the public bucket, attach a public/custom domain, set it as `R2_PUBLIC_BASE_URL`, and ensure the hostname is permitted by `next.config.ts` if it differs from the existing patterns.

### Dojah

1. Create a Dojah application and enable the relevant NIN lookup product.
2. Use sandbox credentials and `https://sandbox.dojah.io` during development.
3. Set a separate, random `DOJAH_IDENTITY_HASH_SECRET`.
4. Set `DOJAH_VERIFICATION_ENABLED=true`.
5. Test success, mismatch, provider-unavailable/manual-review, invalid NIN, and under-18 paths.

NIN lookup runs server-side. Do not expose App ID/secret values through `NEXT_PUBLIC_` variables or browser code.

### Paystack

1. Start with Paystack test keys.
2. Set the server secret and public key variables.
3. Configure the webhook URL:

   ```text
   https://rent.itshop.ng/api/payments/paystack/webhook
   ```

4. Configure the webhook signing secret expected by the application.
5. Test successful payment, abandoned payment, duplicate initialization, duplicate webhook, and invalid signature.
6. Switch to live credentials only after production-domain QA.

### Resend

1. Verify the sending domain.
2. Create an API key.
3. Set `RESEND_FROM_EMAIL` to an address on the verified domain.
4. Set `ADMIN_ALERT_EMAIL`.
5. Test order confirmation, admin alert, order status, lead magnet, and reminder templates.

If Resend is absent, email delivery is skipped/fails safely according to the service; a committed order is not rolled back because an email failed.

### Sanity

1. Create a Sanity project and dataset.
2. Add the project ID, dataset, and read token variables.
3. Run `npm.cmd run studio:dev` for the standalone Studio development server, or use the embedded `/studio` route.
4. Create/publish content using the schemas in `src/sanity/schemas`.
5. Configure a webhook to:

   ```text
   https://rent.itshop.ng/api/revalidate/sanity
   ```

6. Include the configured revalidation secret in the `x-sanity-secret` request header (or a `secret` query parameter).

Supported schema types include SEO landing page, guide article, policy page, FAQ item, homepage section, testimonial, and lead magnet. Hard-coded fallbacks keep key pages available when Sanity is unconfigured or a document is missing.

## 12. Scheduled return reminders

`vercel.json` calls `/api/cron/rental-reminders` every day at `07:00` UTC.

The job checks active rentals/returns and sends idempotent reminders:

- three days before return;
- one day before return;
- on the return date;
- daily after the return becomes overdue (the notification key includes overdue day count).

It also changes due orders to `RETURN_DUE` and their return record to `DUE`. When `ADMIN_ALERT_EMAIL` is set, staff receive a corresponding alert.

For manual testing, call the endpoint with the configured authorization:

```powershell
$headers = @{ Authorization = "Bearer $env:CRON_SECRET" }
Invoke-RestMethod -Uri http://localhost:3000/api/cron/rental-reminders -Headers $headers
```

Do not expose `CRON_SECRET` in client code or a public command history.

## 13. Routes and API reference

### Main public routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/equipment` | Catalogue |
| `/equipment/[categorySlug]` | Category listing |
| `/equipment/[categorySlug]/[productSlug]` | Product details/rental actions |
| `/cart` | Browser cart |
| `/checkout` | Guest identity, documents, order, and payment |
| `/track/[reference]?token=...` | Private customer order tracking |
| `/payment/success`, `/payment/failed` | Payment result UI |
| `/contact` | Contact form |
| `/how-it-works`, `/faq` | Customer education |
| `/rental-agreement`, `/delivery-return-policy`, `/privacy-policy`, `/terms-and-conditions` | Policies |
| `/guides/[slug]` | Sanity guide articles |
| `/locations/[slug]`, `/solutions/[slug]` | Dynamic SEO pages |
| `/studio` | Sanity Studio |

The repository also contains static SEO/use-case landing pages for Lagos, training, CBT exams, bulk rentals, business, schools, individuals, remote teams, NGOs/institutions, events, pricing, and Nigerian equipment rental.

### Admin routes

All `/admin/*` routes except `/admin/login` require a valid admin session. Sections include dashboard, products, categories, pricing rules, inventory, orders/order detail, customers, documents, payments, deliveries, returns, enquiries, special requests, and settings.

### API summary

| Endpoint | Methods | Access/purpose |
| --- | --- | --- |
| `/api/products` | GET, POST | Public list; admin create |
| `/api/products/[id]` | GET, PATCH | Public detail; admin update |
| `/api/categories` | GET, POST | Public list; admin create |
| `/api/categories/[id]` | PATCH | Admin |
| `/api/pricing/calculate` | POST | Public server-authoritative quote |
| `/api/pricing/rules` | GET, PATCH | Admin |
| `/api/identity-verifications/nin` | POST | Public, rate-limited identity preparation |
| `/api/identity-verifications/organisation` | POST | Public manual-review preparation |
| `/api/identity-documents/presign` | POST | Public with valid identity token |
| `/api/orders` | GET, POST | Admin list; public guest order create |
| `/api/orders/[id]` | GET, PATCH | Admin |
| `/api/payments/paystack/initiate` | POST | Public with order checkout token |
| `/api/payments/paystack/webhook` | POST | Paystack-signed webhook |
| `/api/auth/admin/login`, `/logout` | POST | Admin session lifecycle |
| `/api/admin/dashboard` | GET | Admin |
| `/api/inventory`, `/api/inventory/[id]` | GET, PATCH | Admin |
| `/api/customers` | GET | Admin |
| `/api/documents`, `/api/documents/[id]` | GET/PATCH | Admin; signed document access |
| `/api/documents/upload` | POST | Admin public product asset upload |
| `/api/payments`, `/api/payments/[id]` | GET, PATCH | Admin |
| `/api/deliveries`, `/api/deliveries/[id]` | GET, PATCH | Admin |
| `/api/returns`, `/api/returns/[id]` | GET, PATCH | Admin |
| `/api/special-requests`, `/api/special-requests/[id]` | GET/POST/PATCH | Public create; admin list/update |
| `/api/contact` | POST | Public contact submission |
| `/api/lead-magnet` | POST | Public lead capture/email delivery |
| `/api/revalidate/sanity` | POST | Secret-authorized Sanity webhook |
| `/api/cron/rental-reminders` | GET | Bearer-secret cron job |

API responses use the shared error wrapper. Client integrations should check the HTTP status and read `error.message` when present; validation failures may include structured details.

## 14. Content and SEO how-to

### Add a hard-coded landing page

1. Create the route under `src/app/<slug>/page.tsx`.
2. Supply unique metadata and canonical URL.
3. Reuse components in `src/components/seo`.
4. Add useful internal links and FAQs where relevant.
5. Confirm inclusion in `src/app/sitemap.ts` and indexing rules.
6. Test the structured data output and mobile layout.

### Add a Sanity guide

1. Open Studio and create a `guideArticle`.
2. Set a unique slug, excerpt, body, author/date, related pages, and FAQs.
3. Publish the document.
4. Open `/guides/<slug>`.
5. Confirm the webhook revalidated the page and sitemap behavior is correct.

### Indexing rules

Public SEO routes should have canonical metadata and may appear in `sitemap.xml`. Admin, cart, checkout, payment, Studio, API, tracking/private, and filtered URLs should remain noindex/excluded as implemented by metadata, robots, and sitemap logic.

When adding a remote image host, add a precise `remotePatterns` entry in `next.config.ts`; do not broadly allow arbitrary hosts.

## 15. Security and privacy notes

- Admin sessions use HS256-signed JWTs in httpOnly, same-site cookies; production cookies are secure.
- Admin authorization is checked at route/page boundaries and again for sensitive handlers.
- Passwords use bcrypt; the cost is configurable.
- Identity inputs are validated, rate limited, and tied to expiring, single-use sessions.
- Sensitive identity values/IP markers use keyed hashes rather than being exposed to the browser.
- Identity files are restricted to PDF/JPEG/PNG/WebP and 8 MB, checked again server-side after upload.
- Private files remain in a private R2 bucket and are viewed through short-lived signed URLs.
- Paystack webhook bodies are verified before payment state changes in production.
- Pricing and order totals are recalculated on the server.
- Tracking requires a high-entropy token, not only a guessable reference.
- Notification and payment initialization records provide idempotency.
- Secrets must never use `NEXT_PUBLIC_`, appear in logs, or be committed.

Operationally, identity documents are sensitive personal data. Define and implement a retention/deletion policy, restrict R2/dashboard access to necessary staff, review Cloudflare/Neon/Sanity/Resend access, and rotate secrets when staff or environments change.

## 16. Deployment runbook

1. Run locally:

   ```powershell
   npm.cmd run lint
   npm.cmd run typecheck
   npm.cmd run build
   ```

2. Push the intended commit to the deployment repository.
3. Provision production PostgreSQL/Neon, R2, Dojah, Paystack, Resend, and Sanity.
4. Add all production environment variables in Vercel for the correct environments.
5. Apply migrations with `npx.cmd prisma migrate deploy`.
6. Seed once using strong bootstrap credentials.
7. Deploy the Next.js application.
8. Configure and verify Paystack and Sanity webhooks.
9. Confirm the Vercel cron has been registered from `vercel.json`.
10. Run the production smoke/QA checklist below.
11. Submit `https://rent.itshop.ng/sitemap.xml` to search engines after launch review.

Do not run `prisma migrate dev` as the production release command; use `prisma migrate deploy` for already committed migrations.

## 17. QA checklist

### Build and code quality

- `npm.cmd run lint` passes.
- `npm.cmd run typecheck` passes.
- `npm.cmd run build` passes with production-like environment variables.
- No secrets or `.env` files appear in the Git diff.

### Storefront

- Homepage, equipment/category/product pages render on desktop and mobile.
- Product images, specifications, rates, availability, and links are correct.
- Cart add/remove/quantity changes persist across navigation.
- Single and bulk pricing enforce their respective minimum days.
- Maximum duration and invalid date ranges show clear errors.
- Above-stock checkout is visibly identified as a request.

### Identity and checkout

- Individual valid NIN, invalid NIN, mismatch, under-18, and provider-unavailable cases behave correctly.
- Organisation flow requires all three document types.
- Missing consent/agreement blocks progress.
- Invalid MIME type and files above 8 MB are rejected.
- Expired/reused identity tokens and excessive upload attempts are rejected.
- Successful order creates customer, items, documents, delivery, return record, and timeline data.

### Payments and tracking

- Paystack test transaction initializes once and duplicate attempts reuse/block correctly.
- Invalid webhook signature is rejected.
- `charge.success` marks payment/order paid exactly once.
- Tracking is inaccessible with a missing/wrong token.
- Correct tracking link shows only customer-visible timeline events.

### Admin/operations

- Unauthenticated `/admin/*` access redirects to login.
- Product/category/pricing changes appear on the storefront.
- Identity must be approved before fulfilment statuses.
- Document links expire and private bucket objects are not public.
- Delivery, inventory, return, and order statuses stay operationally consistent.
- Status emails/timeline events are not duplicated.
- Reminder job covers 3-day, 1-day, today, and overdue cases.

### SEO/content

- Each indexable page has unique title, description, canonical URL, and one clear H1.
- Product/Breadcrumb and FAQ structured data validate where used.
- `robots.txt` and `sitemap.xml` exclude private/noindex routes.
- Sanity publishing and webhook revalidation work.
- No layout overlap, horizontal overflow, or unusable controls occurs on mobile.

## 18. Troubleshooting

### `npm.ps1 cannot be loaded`

Use the Windows command shim:

```powershell
npm.cmd run dev
```

### `DATABASE_URL is not configured` or checkout returns 503

Set `DATABASE_URL` in `.env`, restart the dev server, then run migration and seed commands. Public fallback catalogue rendering does not mean checkout persistence is configured.

### Prisma Client/schema mismatch

```powershell
npm.cmd run db:generate
npm.cmd run db:migrate
```

Restart the Next.js process afterward.

### Admin login fails

- Confirm the database is reachable.
- Confirm `ADMIN_SESSION_SECRET` has at least 32 characters.
- Rerun `npm.cmd run db:seed` with the intended email/password.
- Clear the `itshop_admin_session` cookie if its signing secret changed.

### Identity verification always enters manual review

Check `DOJAH_VERIFICATION_ENABLED`, base URL, App ID, secret, sandbox data, and outbound connectivity. Provider failure may deliberately yield manual review; actual submitted-data mismatch should return an error.

### R2 browser upload fails/CORS error

Confirm the private bucket CORS origin exactly matches the browser origin, `PUT` is allowed, and `Content-Type` is allowed. Also verify R2 credentials, account ID, bucket name, and that the identity session has not expired.

### Product image upload fails

Unlike development private identity mocks, public product upload requires R2 configuration. Set public bucket credentials and `R2_PUBLIC_BASE_URL`; add its hostname to `next.config.ts` if necessary.

### Paystack initialization fails

Confirm the database order exists, checkout token matches, identity session is attached, order is not already paid, secret is valid for the intended test/live mode, and `NEXT_PUBLIC_SITE_URL` is an absolute reachable origin.

### Paystack success page opens but order remains unpaid

Inspect webhook delivery/signature configuration and server logs. The callback page is not authoritative; payment changes rely on the webhook.

### Emails do not arrive

Confirm the Resend API key, verified sender domain/address, recipient, and provider logs. Inspect `NotificationLog` for `SKIPPED` or `FAILED`. Email failure does not undo an already-created order.

### Sanity content does not appear

Confirm project/dataset values, token permissions, document type/slug, publication state, and revalidation secret. Key landing/policy pages may continue showing fallback content when the CMS query fails.

## 19. Maintenance guidance

- Commit every Prisma schema change with its migration and regenerated client expectations.
- Keep `.env.example` and this guide synchronized with code changes.
- Add automated unit/integration tests for pricing, identity states, payment idempotency/signatures, auth, and order transitions before expanding risk-heavy workflows.
- Review dependency, database, storage, email, and webhook logs regularly.
- Test restore procedures and database backups.
- Audit admin users and third-party access periodically.
- Rotate session, cron, identity hash, webhook, and provider secrets on a defined schedule.
- Revisit identity-document retention and deletion requirements with the business/legal owner.

## 20. Useful source locations

| Concern | Location |
| --- | --- |
| Package commands/dependencies | `package.json` |
| Environment template | `.env.example` |
| Next.js settings | `next.config.ts` |
| Vercel cron | `vercel.json` |
| Database schema/migrations/seed | `prisma/` |
| Route pages and APIs | `src/app/` |
| Checkout UI | `src/components/checkout/` |
| Admin UI | `src/components/admin/` and `src/app/admin/` |
| Domain services | `src/lib/server/modules/` |
| Auth/session | `src/lib/server/auth/` |
| Client stores | `src/lib/client/stores/` |
| Launch catalogue fallback | `src/lib/catalog.ts` |
| Sanity schema and queries | `src/sanity/` and `src/lib/sanity/` |
| Email templates | `emails/` |
| Static images/assets | `public/` |
