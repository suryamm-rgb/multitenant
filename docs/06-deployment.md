# 6. Deployment: real domains

Goal: each website on its own domain (for example `https://pattemmedia.com`), all managed by one CMS.

```
https://cms.pattem.com        -> CMS (admin + API)        <- editors log in here
https://pattemmedia.com       -> sites/pattem-media
https://pattem-international.com -> sites/pattem-international
...
```

The domains below are examples. Use your real ones.

## 6.1 Deploy the CMS

1. Create a hosted MongoDB (for example MongoDB Atlas) and copy its connection string.
2. Host the root project on a Node host (Vercel, a VPS, Docker, etc.) at a CMS address such as `https://cms.pattem.com`.
3. Set environment variables:

```env
DATABASE_URL=mongodb+srv://<user>:<password>@<cluster>/<db>
PAYLOAD_SECRET=<new long random value, not the local one>
SITE_URL_PATTEM_MEDIA=https://pattemmedia.com
SITE_URL_PATTEM_INTERNATIONAL=https://pattem-international.com
SITE_URL_PATTEM_RETAIL=https://pattemretail.com
SITE_URL_PATTEM_FOODWORK=https://pattemfoodwork.com
SITE_URL_PATTEM_FOUNDATION=https://pattemfoundation.com
```

4. Build and start: `pnpm build` then `pnpm start`.
5. Create the first super admin in `/admin` (do **not** run `pnpm seed`: it uses development passwords and refuses to run in production).
6. Create the five tenants and set each tenant's **Domain**.

## 6.2 Deploy each website

For each folder in `sites/`, create a separate project on your host with the **root directory** set to
that folder. Set:

| Variable | Value |
|---|---|
| `CMS_URL` | `https://cms.pattem.com` |
| `NEXT_PUBLIC_CMS_URL` | `https://cms.pattem.com` |
| `TENANT_SLUG` | that site's slug, for example `pattem-media` |

Build command `pnpm build`, start command `pnpm start` (the `start` script already uses the site's port; hosts such as Vercel ignore it).

## 6.3 Attach domains

1. In each website's hosting project, add its domain (`pattemmedia.com`, ...).
2. At your DNS provider create the records the host asks for (usually an `A` record and a `CNAME` for `www`).
3. HTTPS certificates are normally issued automatically by the host.

## 6.4 Before going live: checklist

- [ ] New `PAYLOAD_SECRET`; production database, not local
- [ ] Seed users and dev passwords are deleted or changed
- [ ] Only needed super admins exist
- [ ] All five tenant slugs match their sites' `TENANT_SLUG`
- [ ] `SITE_URL_*` point to the real domains (live preview opens the real sites)
- [ ] **Media storage:** uploads are saved on local disk. On serverless/ephemeral hosts they are lost. Add cloud storage (`@payloadcms/storage-s3` or `storage-r2`) before using Media in production. The websites do not display images yet
- [ ] **Caching:** the sites fetch on every request. For high traffic add `revalidate` or on-demand revalidation
- [ ] **Drafts:** Save publishes immediately. Add Payload versions/drafts + Next draft mode if you need a review step
- [ ] Back up the database regularly
- [ ] Decide whether tenant admins may create their own users (today only the super admin can)

## 6.5 Notes

- The CMS public page at `/<tenant-slug>` is a development convenience, not your real website. Real visitors use the five domains.
- Each website can be moved to its own repository or host independently; it depends only on the CMS URL and its slug.
