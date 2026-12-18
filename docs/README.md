# Pattem Multi-Tenant Platform: Documentation

One **Payload CMS** (admin + API + database) that manages the content of **five separate websites**.
Each website is its own Next.js + Tailwind app with its own design and animations.

| # | Document | What it covers |
|---|---|---|
| 1 | [01-installation.md](01-installation.md) | Install everything from zero, step by step |
| 2 | [02-project-structure.md](02-project-structure.md) | Every folder and file, and what it is for |
| 3 | [03-cms-setup.md](03-cms-setup.md) | CMS config: collections, plugin, access control, live preview, blocks |
| 4 | [04-websites.md](04-websites.md) | The five websites: structure, blocks, per-site animation, env vars |
| 5 | [05-running-and-workflow.md](05-running-and-workflow.md) | Daily use: start everything, create a tenant, edit content, live preview |
| 6 | [06-deployment.md](06-deployment.md) | Going live with real domains such as `https://pattemmedia.com` |
| 7 | [07-troubleshooting.md](07-troubleshooting.md) | Errors we hit and how they were fixed |

## Architecture in one picture

```
                    Authors / editors
                           |
                           v
        +------------------------------------------+
        |  CMS   (this folder's root)   port 3000  |
        |  /admin  ->  admin panel                 |
        |  /api    ->  REST + GraphQL API          |
        |  MongoDB ->  tenants, users, pages, media|
        +------------------------------------------+
              ^         ^         ^         ^         ^
              | each website asks only for ITS tenant's pages
              |         |         |         |         |
        +---------+ +---------+ +---------+ +---------+ +---------+
        | media   | | intl.   | | retail  | | foodwork| |foundation|
        | :4101   | | :4102   | | :4103   | | :4104   | | :4105    |
        +---------+ +---------+ +---------+ +---------+ +---------+
              ^
        Visitors open https://pattemmedia.com etc.
```

## The five tenants

| Website | Tenant slug | Local URL | Folder |
|---|---|---|---|
| Pattem Media | `pattem-media` | http://localhost:4101 | `sites/pattem-media` |
| Pattem International | `pattem-international` | http://localhost:4102 | `sites/pattem-international` |
| Pattem Retail | `pattem-retail` | http://localhost:4103 | `sites/pattem-retail` |
| Pattem Foodwork (Foodworks) | `pattem-foodwork` | http://localhost:4104 | `sites/pattem-foodwork` |
| Pattem Foundation | `pattem-foundation` | http://localhost:4105 | `sites/pattem-foundation` |

The tenant slug must match exactly in three places: the **Tenants** record in the admin, the site's
`TENANT_SLUG` env var, and the `SITE_URLS` map in `src/payload.config.ts`.
