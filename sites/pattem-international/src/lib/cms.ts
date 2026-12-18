const CMS_URL = process.env.CMS_URL ?? 'http://localhost:3000'
const TENANT_SLUG = process.env.TENANT_SLUG ?? ''

export type HeroBlock = { blockType: 'hero'; heading: string; subheading?: string | null; buttonLabel?: string | null; buttonLink?: string | null }
export type ContentBlock = { blockType: 'content'; heading?: string | null; body: string }
export type FeaturesBlock = { blockType: 'features'; heading?: string | null; items?: { title: string; description?: string | null }[] | null }
export type StatsBlock = { blockType: 'stats'; heading?: string | null; items?: { value: string; label: string }[] | null }
export type TestimonialsBlock = { blockType: 'testimonials'; heading?: string | null; items?: { quote: string; author: string; role?: string | null }[] | null }
export type CTABlock = { blockType: 'cta'; heading: string; text?: string | null; buttonLabel: string; buttonLink: string }

import type { Media } from './media'

type Text = { text: string }

export type IntlHeroBlock = { blockType: 'intlHero'; headlineLines?: Text[] | null; lede?: string | null; primaryLabel?: string | null; primaryLink?: string | null; secondaryLabel?: string | null; secondaryLink?: string | null; backgroundImage?: Media }
export type IntlAboutBlock = { blockType: 'intlAbout'; eyebrow?: string | null; heading: string; body?: string | null; statement?: string | null; statementEmphasis?: string | null; statementEnd?: string | null; footLabel?: string | null; footLink?: string | null; note?: string | null; tileImage?: Media; images?: { image?: Media; alt?: string | null }[] | null }
export type IntlCapabilitiesBlock = { blockType: 'intlCapabilities'; eyebrow?: string | null; heading: string; softHeading?: string | null; lead?: string | null; forkNote?: string | null; modes?: { number: string; label: string; title: string; body: string; discussHeading?: string | null; discuss?: Text[] | null; buttonLabel?: string | null; buttonLink?: string | null; altNote?: string | null; image?: Media; caption?: string | null }[] | null }
export type IntlTradeSupportBlock = { blockType: 'intlTradeSupport'; eyebrow?: string | null; heading: string; softHeading?: string | null; lead?: string | null; items?: { title: string; body: string }[] | null; note?: string | null }
export type IntlExpertiseBlock = { blockType: 'intlExpertise'; eyebrow?: string | null; heading: string; paragraphs?: { text: string }[] | null; ctaLabel?: string | null; ctaLink?: string | null; tiles?: { title: string; body: string; art: string }[] | null }
export type IntlAudiencesBlock = { blockType: 'intlAudiences'; eyebrow?: string | null; heading: string; softHeading?: string | null; cards?: { tag?: string | null; title: string; body: string; fromLabel?: string | null; toLabel?: string | null; direction?: 'exporter' | 'buyer' | null; buttonLabel?: string | null; buttonLink?: string | null }[] | null }
export type IntlInsightsBlock = { blockType: 'intlInsights'; eyebrow?: string | null; heading: string; postCount?: number | null }
export type IntlFaqBlock = { blockType: 'intlFaq'; eyebrow?: string | null; heading: string; headingUnderlined?: string | null; lead?: string | null; items?: { question: string; answer: string; open?: boolean | null }[] | null }
export type IntlEnquiryBlock = { blockType: 'intlEnquiry'; eyebrow?: string | null; heading: string; lead?: string | null; notice?: string | null; submitLabel?: string | null }

export type Block =
  | HeroBlock | ContentBlock | FeaturesBlock | StatsBlock | TestimonialsBlock | CTABlock
  | IntlHeroBlock | IntlAboutBlock | IntlCapabilitiesBlock | IntlTradeSupportBlock | IntlExpertiseBlock
  | IntlAudiencesBlock | IntlInsightsBlock | IntlFaqBlock | IntlEnquiryBlock

export type Page = { title: string; slug: string; layout?: Block[] | null }
export type Post = {
  id: string
  title: string
  slug: string
  excerpt?: string | null
  author?: string | null
  publishedAt?: string | null
  body: string
}

/** GET {CMS_URL}/api/<collection> filtered to THIS website's tenant only. */
async function query<T>(collection: string, where: Record<string, string>, extra: Record<string, string> = {}): Promise<T[]> {
  const url = new URL(`/api/${collection}`, CMS_URL)
  url.searchParams.set('where[tenant.slug][equals]', TENANT_SLUG)
  for (const [k, v] of Object.entries(where)) url.searchParams.set(`where[${k}][equals]`, v)
  for (const [k, v] of Object.entries(extra)) url.searchParams.set(k, v)
  try {
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) return []
    return ((await res.json()) as { docs: T[] }).docs
  } catch {
    return [] // CMS offline: the site still renders with defaults
  }
}

export async function getPage(slug = 'home'): Promise<Page | null> {
  return (await query<Page>('pages', { slug }, { limit: '1' }))[0] ?? null
}

export async function getPosts(): Promise<Post[]> {
  return query<Post>('posts', {}, { sort: '-publishedAt', limit: '50', depth: '0' })
}

export async function getPost(slug: string): Promise<Post | null> {
  return (await query<Post>('posts', { slug }, { limit: '1', depth: '0' }))[0] ?? null
}

export const formatDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
