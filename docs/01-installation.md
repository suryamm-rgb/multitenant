# 1. Installation (end to end)

## 1.1 Requirements

| Tool | Version | Check |
|---|---|---|
| Node.js | `^22.23.5`, `^24.22.3` or `>=26.13.1` (see `engines` in `package.json`) | `node -v` |
| pnpm | 10 or 11 | `pnpm -v` |
| MongoDB | any recent version, running locally or hosted (Atlas) | `mongosh --eval "db.version()"` |

> Use **one** pnpm major version for a given `node_modules`. Installing with pnpm 11 and then running
> pnpm 10 gives `ERR_PNPM_UNEXPECTED_STORE`. See [troubleshooting](07-troubleshooting.md).

## 1.2 Step 1: Create the Payload blank project (the CMS)

```bash
npx create-payload-app@latest
```

Choose:
- Template: **blank**
- Database: **MongoDB**
- Package manager: **pnpm**

This creates the root project: `src/payload.config.ts`, `src/collections/Users.ts`,
`src/collections/Media.ts`, the `(payload)` admin routes and the `(frontend)` demo route.

Create `.env` (copy from `.env.example`):

```bash
cp .env.example .env
```

```env
DATABASE_URL=mongodb://127.0.0.1/m-t
PAYLOAD_SECRET=<long random string>      # generate: openssl rand -hex 32
```

## 1.3 Step 2: Install the multi-tenant plugin

```bash
pnpm add @payloadcms/plugin-multi-tenant@3.97.0
```

Keep it on the **same version** as the other `@payloadcms/*` packages (`3.97.0`).

## 1.4 Step 3: Install Tailwind CSS v4 (CMS frontend)

```bash
pnpm add -D tailwindcss @tailwindcss/postcss postcss
```

Create `postcss.config.mjs`:

```js
const config = { plugins: { '@tailwindcss/postcss': {} } }
export default config
```

Replace `src/app/(frontend)/styles.css` with:

```css
@import 'tailwindcss';
```

## 1.5 Step 4: Add the CMS code

Create these files (full contents are explained in [03-cms-setup.md](03-cms-setup.md)):

| File | Purpose |
|---|---|
| `src/access/isSuperAdmin.ts` | Helper: is this user a super admin? |
| `src/collections/Tenants.ts` | The tenants (websites) |
| `src/collections/Users.ts` | Users + `roles` field |
| `src/collections/Pages.ts` | Pages with a `layout` blocks field |
| `src/blocks/index.ts` | Hero, Content, Features, CTA block definitions |
| `src/payload.config.ts` | Register collections, the plugin and live preview |

Then regenerate types and the admin import map:

```bash
pnpm generate:types
pnpm generate:importmap
```

## 1.6 Step 5: Install the five websites

Each website is an independent app under `sites/`. For each one:

```bash
cd sites/pattem-media
pnpm install --ignore-workspace
```

Repeat for `pattem-international`, `pattem-retail`, `pattem-foodwork`, `pattem-foundation`.

One-liner for all five:

```bash
for d in sites/*/; do (cd "$d" && pnpm install --ignore-workspace); done
```

Each site's dependencies:

```bash
pnpm add next@16.4.6 react@19.2.9 react-dom@19.2.9 @payloadcms/live-preview-react@3.97.0
pnpm add -D tailwindcss @tailwindcss/postcss postcss typescript @types/node @types/react @types/react-dom
```

(`--ignore-workspace` is needed because the root has a `pnpm-workspace.yaml`.)

Create each site's `.env.local` from its `.env.example`:

```bash
cp sites/pattem-media/.env.example sites/pattem-media/.env.local
```

```env
CMS_URL=http://localhost:3000
NEXT_PUBLIC_CMS_URL=http://localhost:3000
TENANT_SLUG=pattem-media
```

## 1.7 Step 6: Start MongoDB

Local MongoDB (macOS Homebrew):

```bash
brew services start mongodb-community
```

Or use an Atlas connection string in `DATABASE_URL`.

## 1.8 Step 7: First run

Terminal 1, the CMS:

```bash
pnpm dev                       # http://localhost:3000
```

Create the first super admin by either:

- **Option A: sample data (recommended for local dev).** Creates the super admin, five tenants, a home page with blocks for each, and one admin user per tenant:
  ```bash
  pnpm seed
  ```
  Logins are defined at the top of `scripts/seed.ts` (local dev passwords only).
- **Option B: manual.** Open http://localhost:3000/admin, create the first user, then set its **Roles** to `super-admin`.

Terminal 2, one website (repeat per site):

```bash
cd sites/pattem-media && pnpm dev     # http://localhost:4101
```

## 1.9 Step 8: Verify

```bash
npx tsc --noEmit                       # CMS type check
pnpm build                             # CMS production build
for d in sites/*/; do (cd "$d" && pnpm build); done   # all five sites
```

Checklist:
- [ ] http://localhost:3000/admin shows the login page
- [ ] After login the dashboard lists Users, Tenants, Pages, Media
- [ ] http://localhost:4101 shows the Pattem Media landing page
- [ ] In the admin, open a page, click the **eye icon** (Live Preview), the website appears beside the form
