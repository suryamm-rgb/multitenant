# 4. The five websites

Each website in `sites/` is a small, independent Next.js 16 + Tailwind v4 app. It has **no database and
no admin**. It only reads content from the CMS API and renders it with its own design.

## 4.1 How a website gets its content

`src/lib/cms.ts` in each site:

```
GET {CMS_URL}/api/pages
    ?where[tenant.slug][equals]={TENANT_SLUG}
    &where[slug][equals]=home
    &limit=1
```

- Only this tenant's page is requested, so a site can never show another tenant's content.
- If the CMS is offline or the page does not exist, the site still renders its default title and animation.
- `page.tsx` uses `export const dynamic = 'force-dynamic'`, so content is fetched fresh on every request.

## 4.2 Page layout

`src/app/page.tsx` renders, top to bottom:
1. The **animated intro section** (unique per site). The heading is the page `title`.
2. `<RenderBlocks>`: the page's `layout` blocks in the order set in the admin.
3. `<RefreshOnSave />`: live preview refresh.

## 4.3 Per-site identity

| Site | Port | Colours (bg / text / accent) | Intro animation | Block reveal animation |
|---|---|---|---|---|
| Pattem Media | 4101 | `#0b0b12` / `#f5f5f7` / `#ff3d71` | Scrolling news ticker, headline slides up | Slide up |
| Pattem International | 4102 | `#04121f` / `#e8f4ff` / `#38bdf8` | Rotating orbit rings | Scale in |
| Pattem Retail | 4103 | `#fff7ed` / `#1c1917` / `#f97316` | Popping category cards, pulsing SALE badge | Pop |
| Pattem Foodworks | 4104 | `#f5f1e8` / `#1e1b16` / `#8b3a2e` | Design-based, see 4.8 | Fade up on scroll |
| Pattem Foundation | 4105 | `#f0fdf4` / `#14532d` / `#16a34a` | Breathing circles, slow text reveal | Blur fade |

To restyle a site, edit only its own `src/app/globals.css` (variables and keyframes) and the intro
section in its `src/app/page.tsx`. Nothing is shared between sites.

## 4.4 Block components

| Component | Renders block | Notes |
|---|---|---|
| `Hero.tsx` | `hero` | Heading, subheading, accent-coloured button |
| `Content.tsx` | `content` | Heading + body text (line breaks kept) |
| `Features.tsx` | `features` | 3-column grid of cards with accent top border, staggered reveal |
| `CTA.tsx` | `cta` | Full-width accent-coloured band with a white button |

All use the CSS variable `--accent`, so each site's colours apply automatically.

## 4.5 Environment variables

| Variable | Used for | Example |
|---|---|---|
| `CMS_URL` | Server-side API calls | `http://localhost:3000` |
| `NEXT_PUBLIC_CMS_URL` | Live preview refresh (runs in the browser) | `http://localhost:3000` |
| `TENANT_SLUG` | Which tenant this site shows | `pattem-media` |

## 4.6 Adding a sixth website

1. Copy `sites/pattem-media` to `sites/<new-slug>`; change the port in `package.json` and `TENANT_SLUG` in `.env.local`.
2. Restyle `globals.css` and the intro in `page.tsx`.
3. In the admin, create a tenant with the same slug.
4. In `src/payload.config.ts`, add the slug to `SITE_URLS`.
5. `pnpm install --ignore-workspace` and `pnpm dev` in the new folder.

## 4.7 Pattem International: design-based site

`sites/pattem-international` is built from an approved static design (HTML/CSS/JS), converted to
Next.js + Tailwind v4. Unlike the other four sites it does not use the generic animated intro: its
home page is made entirely of the `intl*` blocks below, and it has its own header and footer.

| Design section | CMS block (`src/blocks/international.ts`) | Site component (`sites/pattem-international/src/blocks/intl/`) |
|---|---|---|
| Hero | `intlHero` | `Hero.tsx` (+ `components/intl/Dust.tsx` particles) |
| About | `intlAbout` | `About.tsx` |
| Land, Air & Sea | `intlCapabilities` | `Capabilities.tsx` |
| Trade support | `intlTradeSupport` | `TradeSupport.tsx` (diagram in `components/intl/art.ts`) |
| What we handle (bento) | `intlExpertise` | `Expertise.tsx` (6 illustration presets) |
| Who we serve | `intlAudiences` | `Audiences.tsx` |
| Insights | `intlInsights` | `Insights.tsx` (pulls the latest Posts) |
| FAQ | `intlFaq` | `Faq.tsx` |
| Contact | `intlEnquiry` | `Enquiry.tsx` + `components/intl/EnquiryForm.tsx` |

- **Design tokens** (navy, blue, fonts Manrope + IBM Plex Sans) live in `src/app/globals.css` under `@theme`.
- **Header and footer** are code (`components/intl/Header.tsx`, `Footer.tsx`), not CMS content.
- **Images** are optional upload fields (Media). Without an upload a gradient placeholder is shown.
- **Enquiry form** validates but sends nothing: no destination is approved yet (as in the design).
- **Sample content:** `pnpm seed:intl` fills the home page with the design's text (it refuses to overwrite a hand-edited page unless you pass `--force`).
- **Simplifications vs the original:** the GSAP pinned scroll story and the animated aircraft are not
  reproduced; sections use CSS scroll-reveal and a static layout instead.
- All `intl*` blocks appear in every tenant's block picker; only this site renders them.

## 4.8 Pattem Foodworks: design-based site

`sites/pattem-foodwork` is also built from an approved static design (terracotta on warm paper,
Source Serif 4 + Public Sans). Its home page is made of the `ffw*` blocks; header and footer are code.

| Design section | CMS block (`src/blocks/foodworks.ts`) | Site component (`sites/pattem-foodwork/src/blocks/ffw/`) |
|---|---|---|
| Hero | `ffwHero` | `Hero.tsx` |
| Meet Foodworks (bento) | `ffwMeet` | `Meet.tsx` |
| Rice processing steps | `ffwProcessing` | `Processing.tsx` + `components/ffw/Processing.tsx` (client) |
| Commitment | `ffwCommitment` | `Commitment.tsx` (5 icon presets) |
| Our foods | `ffwFoods` | `Foods.tsx` |
| Farmers to family | `ffwFarmers` | `Farmers.tsx` |
| Organic | `ffwOrganic` | `Organic.tsx` |
| Partners | `ffwPartners` | `Partners.tsx` |
| Enquiry | `ffwEnquiry` | `Enquiry.tsx` + `components/ffw/EnquiryForm.tsx` |

- **Design tokens** live in `src/app/globals.css` under `@theme`; fonts are set in `src/app/layout.tsx`.
- **Images** are optional uploads; without one a gradient placeholder is shown.
- **Enquiry form** validates but sends nothing (no inbox approved yet).
- **Sample content:** `pnpm seed:ffw` (use `--force` to overwrite an edited page).
- **Simplifications vs the original:** the canvas image-sequence processing animation and the pinned
  GSAP farmers-to-family scene are replaced by a sticky step layout and a stacked layout; the dotted
  India map is a simple dot pattern.
- The tenant is still named "Pattem Foodwork" with slug `pattem-foodwork`.
