# 2. Project structure (file by file)

```
multitenant/
├── src/                      <- the CMS (admin + API)
├── sites/                    <- the five public websites
│   ├── pattem-media/
│   ├── pattem-international/
│   ├── pattem-retail/
│   ├── pattem-foodwork/
│   └── pattem-foundation/
├── scripts/seed.ts           <- sample data
├── tests/                    <- integration + e2e tests
├── docs/                     <- this documentation
└── (root config files)
```

## 2.1 Root files

| File | Purpose |
|---|---|
| `package.json` | CMS dependencies and scripts (`dev`, `build`, `seed`, `seed:intl`, `seed:ffw`, `generate:types`, `lint`, `test`) |
| `pnpm-lock.yaml`, `pnpm-workspace.yaml` | Lockfile and pnpm settings (allowed build scripts) |
| `.env` | **Secrets**: `DATABASE_URL`, `PAYLOAD_SECRET`. Never commit. |
| `.env.example` | Template listing every variable the CMS reads |
| `next.config.ts` | Next.js config wrapped with `withPayload` |
| `tsconfig.json` | TypeScript config. Aliases `@/*` -> `src/*`, `@payload-config`. **Excludes `sites/`** |
| `postcss.config.mjs` | Enables Tailwind v4 for the CMS frontend |
| `eslint.config.mjs` | Lint config (flat config via `eslint-config-next`), ignores `sites/` |
| `vitest.config.mts`, `vitest.setup.ts` | Integration test runner |
| `playwright.config.ts` | End-to-end test runner |
| `Dockerfile`, `docker-compose.yml` | Template container setup (needs `output: 'standalone'` for the Dockerfile) |
| `CLAUDE.md` | Notes for the Claude Code assistant |
| `test.env` | Node flags used by tests |

## 2.2 `src/`: the CMS

| Path | Purpose |
|---|---|
| `src/payload.config.ts` | **Main config.** Collections, multi-tenant plugin, live preview, database, editor |
| `src/payload-types.ts` | Auto-generated TypeScript types. Regenerate with `pnpm generate:types`. Do not edit by hand |
| `src/access/isSuperAdmin.ts` | `isSuperAdmin(user)`: true if `roles` includes `super-admin` |
| `src/collections/Tenants.ts` | Tenant = one website: `name`, `slug`, `domain`. Public read; only super admins create/update/delete |
| `src/collections/Users.ts` | Users with `roles` (`super-admin` / `user`). The plugin adds the `tenants` array. Only super admins create users |
| `src/collections/Pages.ts` | Page: `title`, `slug`, `layout` (blocks). Plugin adds the `tenant` field. Slug is unique per tenant |
| `src/collections/Posts.ts` | Blog post: title, slug, excerpt, author, publishedAt, body (tenant-scoped) |
| `src/fields/uniqueSlug.ts` | Validator: slug unique per tenant (used by Pages and Posts) |
| `src/collections/Media.ts` | Image uploads (tenant-scoped by the plugin) |
| `src/blocks/index.ts` | Block definitions: `hero`, `content`, `features`, `cta` |
| `src/app/(payload)/` | Payload's own routes: `admin/` (panel), `api/` (REST), `api/graphql`, `custom.scss` |
| `src/app/(payload)/admin/importMap.js` | Auto-generated component map (`pnpm generate:importmap`) |
| `src/app/(frontend)/layout.tsx`, `page.tsx` | Small CMS homepage listing the tenants |
| `src/app/(frontend)/styles.css` | `@import 'tailwindcss'` |
| `src/app/(frontend)/[tenantSlug]/page.tsx` | Simple preview page at `/<slug>` (not your real website) |
| `src/app/(frontend)/[tenantSlug]/admin/route.ts` | `/<slug>/admin` selects that tenant and redirects to `/admin` |

## 2.3 `sites/<name>/`: one website (all five are identical in layout)

| Path | Purpose |
|---|---|
| `package.json` | Own dependencies; `dev` runs on the site's port (4101-4105) |
| `.env.local` | `CMS_URL`, `NEXT_PUBLIC_CMS_URL`, `TENANT_SLUG`. Not committed |
| `.env.example` | Template for the above |
| `next.config.ts`, `tsconfig.json`, `postcss.config.mjs` | Standard Next + Tailwind config |
| `.gitignore` | Ignores `node_modules`, `.next`, `.env.local` |
| `src/lib/cms.ts` | `getPage(slug)`: fetches this tenant's page from the CMS API. Block types are defined here |
| `src/app/layout.tsx` | HTML shell + metadata |
| `src/app/globals.css` | Tailwind import, the site's colour variables (`--bg`, `--fg`, `--accent`), **its own keyframe animations**, and the `.reveal` block animation |
| `src/app/page.tsx` | Landing page: animated intro section (unique per site) + `<RenderBlocks>` + `<RefreshOnSave>` |
| `src/app/[slug]/page.tsx` | Any CMS page other than home, at `/<slug>` |
| `src/app/blog/page.tsx`, `blog/[slug]/page.tsx` | Blog list and single post |
| `src/app/not-found.tsx` | 404 page |
| `src/blocks/RenderBlocks.tsx` | Maps each block to its component |
| `src/blocks/Hero.tsx`, `Content.tsx`, `Features.tsx`, `CTA.tsx` | One component per block type |
| `src/components/RefreshOnSave.tsx` | Client component for live preview: refreshes the page when you save in the admin |

## 2.4 Other folders

| Path | Purpose |
|---|---|
| `scripts/seed.ts` | `pnpm seed`: creates super admin, 5 tenants, a home page with blocks each, one tenant admin user each. Idempotent. Refuses to run in production |
| `scripts/seed-international.ts` | `pnpm seed:intl`: fills the Pattem International home page with the 9 `intl*` blocks + 2 posts. Needs `--force` to overwrite an edited page |
| `scripts/seed-foodworks.ts` | `pnpm seed:ffw`: fills the Pattem Foodworks home page with the 9 `ffw*` blocks. Needs `--force` to overwrite an edited page |
| `src/blocks/international.ts`, `src/blocks/foodworks.ts` | Block configs for the two design-based sites |
| `tests/int/api.int.spec.ts` | Integration test (Vitest) |
| `tests/e2e/*.e2e.spec.ts` | Browser tests (Playwright) |
| `tests/helpers/` | Login and test-user helpers |
| `.claude/skills/payload/` | Payload reference docs used by the Claude Code assistant |
