# ITShop Equipment Leasing

`rent.itshop.ng` is a guest-checkout equipment-rental storefront and operations dashboard built for ITShop Nigeria. It combines a public, SEO-focused catalogue with rental pricing, identity verification, document review, online payment, order tracking, delivery/return operations, and CMS-managed content.

## Documentation

The complete project and how-to guide is in [docs/PROJECT_DOCUMENTATION.md](docs/PROJECT_DOCUMENTATION.md). It covers:

- architecture and directory structure;
- local setup and environment variables;
- storefront, checkout, identity, payment, and tracking workflows;
- admin operations for products, orders, documents, inventory, delivery, and returns;
- Neon/PostgreSQL, Cloudflare R2, Dojah, Paystack, Resend, Sanity, and Vercel setup;
- API routes, data model, deployment, security, QA, and troubleshooting.

## Quick start

Requirements: Node.js 20.9 or newer, npm, and PostgreSQL for checkout/admin data.

```powershell
npm.cmd install
Copy-Item .env.example .env
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run dev
```

Open `http://localhost:3000`. The seeded admin credentials come from `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD`; sign in at `http://localhost:3000/admin/login`.

The public catalogue has local fallback content, but creating orders requires `DATABASE_URL`. In development only, Paystack and private R2 uploads can use safe mock paths when their credentials are absent.

## Commands

| Command | Purpose |
| --- | --- |
| `npm.cmd run dev` | Start the Next.js development server with webpack |
| `npm.cmd run build` | Generate Prisma Client and make a production build |
| `npm.cmd run start` | Serve the production build |
| `npm.cmd run lint` | Run ESLint |
| `npm.cmd run typecheck` | Run TypeScript checking without emitting files |
| `npm.cmd run db:generate` | Generate Prisma Client |
| `npm.cmd run db:migrate` | Create/apply development migrations |
| `npm.cmd run db:seed` | Seed the admin, catalogue, inventory, pricing, and settings |
| `npm.cmd run studio:dev` | Start Sanity Studio locally |

## Technology

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma 6, PostgreSQL/Neon, Sanity, Cloudflare R2, Dojah, Paystack, Resend, Zustand, TanStack Query, Zod, and Vercel.
