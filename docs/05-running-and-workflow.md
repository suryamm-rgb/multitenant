# 5. Running the project and daily workflow

## 5.1 Start everything (local)

| Terminal | Folder | Command | URL |
|---|---|---|---|
| 1 | project root | `pnpm dev` | http://localhost:3000 (CMS + admin) |
| 2 | `sites/pattem-media` | `pnpm dev` | http://localhost:4101 |
| 3 | `sites/pattem-international` | `pnpm dev` | http://localhost:4102 |
| 4 | `sites/pattem-retail` | `pnpm dev` | http://localhost:4103 |
| 5 | `sites/pattem-foodwork` | `pnpm dev` | http://localhost:4104 |
| 6 | `sites/pattem-foundation` | `pnpm dev` | http://localhost:4105 |

You only need the CMS plus the site you are working on. MongoDB must be running.

## 5.2 First-time data setup

**Quick (sample data):**
```bash
pnpm seed
```
This creates the super admin, the five tenants, a sample home page with blocks for each, and one admin
user per tenant. Logins and passwords are constants at the top of `scripts/seed.ts`
(local development values only).

**Design content for the two design-based sites** (run from the project root, after `pnpm seed`):
```bash
pnpm seed:intl    # Pattem International; add --force to overwrite an edited home page
pnpm seed:ffw     # Pattem Foodworks;     add --force to overwrite an edited home page
```
The seed scripts live only in the root `package.json`: running them inside `sites/*` fails.

**Manual:**
1. Open http://localhost:3000/admin and create the first user.
2. Edit that user and set **Roles** = `super-admin`.
3. **Tenants** -> Create: name `Pattem Media`, slug `pattem-media`. Repeat for the other four.
4. **Users** -> Create a user per site: set roles `user` and add the tenant under **Tenants**.
5. Log in as that user (or stay as super admin, choosing the tenant in the selector), then **Pages** -> Create with slug `home` and add blocks.

## 5.3 Logging in

| Who | Where |
|---|---|
| Super admin | http://localhost:3000/admin, sees all five tenants, can switch with the selector |
| Tenant user | http://localhost:3000/admin (or the shortcut `http://localhost:3000/<tenant-slug>/admin` which preselects the tenant) |

Tenant users see only their own site's pages, media and users.

## 5.4 Editing a website's content

1. Log in and pick the tenant (super admin only).
2. **Pages** -> open `home`.
3. Change the **Title** (shows as the main heading) and add/reorder/edit blocks under **Layout**.
4. Click **Save**. The website shows the change on its next load.

## 5.5 Live preview

1. In the page editor click the **eye icon** next to Save.
2. The tenant's website opens beside the form (switch Mobile / Tablet / Desktop at the top).
3. Edit and **Save**: the preview refreshes.
4. The "Open in new window" link opens the real site.

Live preview only works if (a) the website is running, and (b) the tenant slug matches an entry in `SITE_URLS`.

## 5.6 Common tasks

| Task | How |
|---|---|
| Reset sample data | `pnpm seed` re-creates anything missing (safe to repeat) |
| Reset a design site's home page | `pnpm seed:intl --force` or `pnpm seed:ffw --force` (discards edits to that page) |
| Add a user for a site | Super admin -> Users -> Create -> roles `user`, add the tenant |
| Change a site's colours | Edit its `sites/<name>/src/app/globals.css` |
| Add a new block type | See [03-cms-setup.md](03-cms-setup.md#adding-a-new-block) |
| Change CMS fields | Edit `src/collections/*`, then `pnpm generate:types` |

## 5.7 Verification commands

```bash
npx tsc --noEmit                                  # CMS types
pnpm build                                        # CMS build
for d in sites/*/; do (cd "$d" && pnpm build); done   # all sites
pnpm test:int                                     # integration test
```
