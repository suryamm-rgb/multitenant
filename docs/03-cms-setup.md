# 3. CMS setup in detail

## 3.1 Plugin configuration (`src/payload.config.ts`)

```ts
plugins: [
  multiTenantPlugin({
    collections: {
      pages: {},     // every page gets a `tenant` field and is filtered by tenant
      media: {},     // every upload too
    },
    userHasAccessToAllTenants: (user) => isSuperAdmin(user),
  }),
],
```

What the plugin does automatically:
- Adds a **`tenant`** field to `pages` and `media`.
- Adds a **`tenants`** array field to `users` (which tenants a user can work in).
- Shows a **tenant selector** in the admin. Non-super-admins only see their own tenants.
- Filters every list, read, update and delete by the current tenant.

## 3.2 Collections

### Tenants
| Field | Type | Notes |
|---|---|---|
| `name` | text, required | Display name |
| `slug` | text, required, unique | Must match the site's `TENANT_SLUG` |
| `domain` | text | The website's real domain (informational today) |

Access: `read` public (sites need it), `create/update/delete` super admin only.

### Users
| Field | Notes |
|---|---|
| `email`, `password` | Built-in auth |
| `roles` | `super-admin` or `user`. Only a super admin can change it |
| `tenants` | Added by the plugin: which websites this user can edit |

Access: only super admins create users.

### Pages
| Field | Notes |
|---|---|
| `title` | Shown as the page heading on the site |
| `slug` | Default `home`. **Unique per tenant** (validated). The site loads `home` |
| `layout` | Blocks field: Hero, Content, Features, CTA |
| `tenant` | Added by the plugin |

Access: public read; writes are limited to the user's tenants by the plugin.

### Posts (blog)
| Field | Notes |
|---|---|
| `title`, `slug` | Slug unique per tenant; opens at `/blog/<slug>` on the website |
| `excerpt` | Short summary on the blog list |
| `author`, `publishedAt` | Shown under the title; list is sorted newest first |
| `body` | Text; a blank line starts a new paragraph |
| `tenant` | Added by the plugin |

Pages other than `home` open at `/<slug>` on the website (for example `/about`).

### Media
Image uploads with `alt` text. Public read. Local disk storage (see [deployment](06-deployment.md) for production).

## 3.3 Blocks (`src/blocks/index.ts`)

| Block slug | Fields |
|---|---|
| `hero` | `heading` (required), `subheading`, `buttonLabel`, `buttonLink` |
| `content` | `heading`, `body` (required) |
| `features` | `heading`, `items[]` (`title` required, `description`) |
| `stats` | `heading`, `items[]` (`value`, `label`), 1-4 items |
| `testimonials` | `heading`, `items[]` (`quote`, `author`, `role`) |
| `intl*` (9 blocks) | Pattem International design sections, see [04-websites.md](04-websites.md#47-pattem-international-design-based-site) |
| `ffw*` (9 blocks) | Pattem Foodworks design sections, see [04-websites.md](04-websites.md#48-pattem-foodworks-design-based-site) |
| `cta` | `heading` (required), `text`, `buttonLabel` (required), `buttonLink` (required) |

### Adding a new block
1. Define it in `src/blocks/index.ts` and add it to `pageBlocks`.
2. Run `pnpm generate:types`.
3. In **each website**: add its type to `src/lib/cms.ts`, create `src/blocks/<Name>.tsx`, add a `case` in `RenderBlocks.tsx`.

## 3.4 Roles and access summary

| Action | Anonymous | Tenant user | Super admin |
|---|---|---|---|
| Read pages, tenants | yes | yes | yes |
| Read users | no | own tenants only | all |
| Create/edit pages & media | no | own tenant only | all |
| Create/edit/delete tenants | no | no | yes |
| Create users | no | no | yes |
| Change a user's roles | no | no | yes |

These rules were tested against the API (cross-tenant create returns 400, edit/delete returns 403).

## 3.5 Live preview

Configured in `admin.livePreview` of `src/payload.config.ts`:

- Enabled for the `pages` collection with Mobile, Tablet and Desktop breakpoints.
- The `url` function looks up the page's tenant and returns that tenant's website URL from the `SITE_URLS` map.
- Defaults are `http://localhost:4101` to `4105`. Override per site with environment variables:

```env
SITE_URL_PATTEM_MEDIA=https://pattemmedia.com
SITE_URL_PATTEM_INTERNATIONAL=https://pattem-international.com
SITE_URL_PATTEM_RETAIL=https://pattemretail.com
SITE_URL_PATTEM_FOODWORK=https://pattemfoodwork.com
SITE_URL_PATTEM_FOUNDATION=https://pattemfoundation.com
```

On the website side, `src/components/RefreshOnSave.tsx` uses `RefreshRouteOnSave` from
`@payloadcms/live-preview-react` to call `router.refresh()` after each save.

> Current limitation: the preview updates on **Save**, which also publishes. Draft/publish workflow
> (Payload versions + Next draft mode) is not set up yet.

## 3.6 Useful scripts

| Command | What it does |
|---|---|
| `pnpm dev` | CMS dev server (port 3000) |
| `pnpm build` / `pnpm start` | Production build / run |
| `pnpm seed` | Sample data (dev only) |
| `pnpm seed:intl` / `pnpm seed:ffw` | Design blocks for Pattem International / Foodworks (dev only, `--force` to overwrite) |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after changing collections |
| `pnpm generate:importmap` | Regenerate the admin component map |
| `pnpm test:int` / `pnpm test:e2e` | Tests |
| `npx tsc --noEmit` | Type check |
