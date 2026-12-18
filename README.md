# Pattem Multi-Tenant Platform

One **Payload CMS** (admin, API, MongoDB) that manages the content of **five separate websites**.
Each website is its own Next.js + Tailwind app in `sites/`, with its own design.

| Website | Tenant slug | Local URL | Folder | Design |
|---|---|---|---|---|
| Pattem Media | `pattem-media` | http://localhost:4101 | `sites/pattem-media` | generic blocks |
| Pattem International | `pattem-international` | http://localhost:4102 | `sites/pattem-international` | `intl*` blocks |
| Pattem Retail | `pattem-retail` | http://localhost:4103 | `sites/pattem-retail` | generic blocks |
| Pattem Foodworks | `pattem-foodwork` | http://localhost:4104 | `sites/pattem-foodwork` | `ffw*` blocks |
| Pattem Foundation | `pattem-foundation` | http://localhost:4105 | `sites/pattem-foundation` | generic blocks |

The CMS runs on http://localhost:3000 (`/admin`, `/api`). Full documentation: **[docs/README.md](docs/README.md)**.

## Quick start

Run everything from the project root unless stated otherwise.

```bash
cp .env.example .env          # set DATABASE_URL and PAYLOAD_SECRET
pnpm install
pnpm dev                      # CMS on :3000
pnpm seed                     # super admin, 5 tenants, sample pages and posts (dev only)
pnpm seed:intl                # Pattem International design blocks (add --force to overwrite)
pnpm seed:ffw                 # Pattem Foodworks design blocks (add --force to overwrite)
```

Then start a website (each in its own terminal):

```bash
cd sites/pattem-foodwork && pnpm install --ignore-workspace && pnpm dev
```

Seed scripts only exist in the root `package.json`. Running `pnpm seed:*` inside `sites/*` fails with "Command not found".
Seeding refuses to run when `NODE_ENV=production`. Seed logins are local development values in `scripts/seed.ts`.

## Scripts (root)

| Script | Purpose |
|---|---|
| `pnpm dev` / `build` / `start` | CMS dev server, build, production server |
| `pnpm seed` | Super admin, 5 tenants, home + about pages, 3 posts each, one tenant admin each |
| `pnpm seed:intl` | Fill the Pattem International home page with the 9 `intl*` blocks and 2 posts |
| `pnpm seed:ffw` | Fill the Pattem Foodworks home page with the 9 `ffw*` blocks |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after changing collections or blocks |
| `pnpm lint`, `test:int`, `test:e2e` | Lint, Vitest, Playwright |

## How it fits together

- **Collections:** Users (roles `super-admin` / `user`), Tenants, Pages (`layout` blocks), Posts (blog), Media.
- **Multi-tenant plugin** adds a `tenant` field to pages, posts and media and filters the admin by tenant.
  Tenant users only see their own tenants; super admins see all.
- **Blocks:** generic (`hero`, `content`, `features`, `stats`, `testimonials`, `cta`), `intl*` for
  Pattem International (`src/blocks/international.ts`) and `ffw*` for Pattem Foodworks (`src/blocks/foodworks.ts`).
  Every block appears in every tenant's picker; only the matching site renders it.
- **Websites** fetch only their tenant's content over REST (`/api/pages?where[tenant.slug][equals]=...`).
- **Live preview** is configured per tenant in `src/payload.config.ts` (`SITE_URLS`).

The tenant slug must match in the Tenants record, the site's `TENANT_SLUG` env var and `SITE_URLS`.
Note the Foodworks tenant slug is `pattem-foodwork` (no "s").
