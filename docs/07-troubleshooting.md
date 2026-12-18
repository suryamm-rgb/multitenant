# 7. Troubleshooting

Problems we actually hit while building this, and their fixes.

| Symptom | Cause | Fix |
|---|---|---|
| `Another next dev server is already running` | A dev server for this folder is already on port 3000 | Use that one, or `kill <PID>` (shown in the message) and start again |
| `This site can't be reached ... http://pattem-international/` | Address has no port; the browser treated it as a hostname | Use `http://localhost:4102` for the site, `http://localhost:3000/admin` for the CMS |
| A different website appears on the site port | Another app on your machine uses that port (3102 and 3103 were taken) | Check with `lsof -nP -iTCP:<port> -sTCP:LISTEN`. The sites were moved to ports 4101-4105 |
| `The email or password provided is incorrect` | Wrong credentials, or the user does not exist (database was wiped) | Re-run `pnpm seed`, or create the first user at `/admin` |
| Live preview eye icon is missing or the pane is blank | Tenant slug not in `SITE_URLS`, or the site is not running, or the CMS was not restarted after config change | Match the slug, start the site, restart `pnpm dev` |
| Website shows only its default title, no blocks | No `home` page for that tenant, slug typo, or CMS offline | Create the `home` page under the right tenant; check `TENANT_SLUG` and `CMS_URL` |
| API error `The following path cannot be queried: slug` | Tenants were not publicly readable, so the `tenant.slug` filter failed for anonymous requests | Fixed: `Tenants` has `read: () => true` |
| `This tenant already has a page with this slug` | Two pages with the same slug in one tenant | Change the slug (one `home` per tenant) |
| `ERR_PNPM_UNEXPECTED_STORE` | `node_modules` installed with pnpm 11 but you run pnpm 10 (or the reverse) | Use one version. `pnpm -v`; with Homebrew: `/opt/homebrew/bin/pnpm` is v11 |
| `pnpm lint` failed with `Cannot find package '@eslint/eslintrc'` / circular JSON | Old ESLint config style with `eslint-config-next` 16 | Fixed: `eslint.config.mjs` now imports `eslint-config-next/core-web-vitals` and `/typescript` |
| TypeScript error about `.next/types/validator.ts` | Stale generated types after deleting a route | `rm -rf .next/types` and run again |
| `Unsupported engine` warning | Node/pnpm slightly older than `engines` | Harmless locally; upgrade Node before production |
| `"pnpm" field in package.json is no longer read` warning | pnpm 11 moved settings | Harmless; move `onlyBuiltDependencies` to `pnpm-workspace.yaml` (`allowBuilds`) if you want it gone |
| `favicon.ico 404` in logs | No favicon in the template | Harmless; add `src/app/favicon.ico` |
| `Command "seed:intl" not found` (`ERR_PNPM_RECURSIVE_EXEC_FIRST_FAIL`) | Ran from `sites/<name>`; seed scripts exist only in the root | `cd` to the project root, then `pnpm seed:intl` |
| `Home page already uses the design blocks. Use --force` | Not an error: the page is already seeded | Add `--force` only to reset it (discards edits) |
| Tenant user sees one Hero block / no seeded blocks | User not assigned to the right tenant, or a duplicate tenant exists (e.g. `pattem international` with slug `/pattem-international`) | Use **Filter by Tenant**, add the tenant to the user, delete the duplicate |
| Cannot log in as tenant user to the right site | Still logged in as another user | Log out first, then use `/<tenant-slug>/admin` |

## Handy checks

```bash
# Is the CMS up?
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/admin

# What does a site's API call return?
curl -s -G http://localhost:3000/api/pages \
  --data-urlencode "where[tenant.slug][equals]=pattem-media" \
  --data-urlencode "where[slug][equals]=home" --data-urlencode limit=1

# Which process uses a port?
lsof -nP -iTCP:4101 -sTCP:LISTEN
```
