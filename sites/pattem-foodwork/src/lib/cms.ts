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

export type FfwHeroBlock = { blockType: 'ffwHero'; line1: string; line2Italic?: string | null; line2?: string | null; line3?: string | null; line3Emphasis?: string | null; description?: string | null; primaryLabel?: string | null; primaryLink?: string | null; secondaryLabel?: string | null; secondaryLink?: string | null; backgroundImage?: Media; imageAlt?: string | null }
export type FfwMeetBlock = { blockType: 'ffwMeet'; eyebrow?: string | null; heading: string; paragraphs?: Text[] | null; badge?: string | null; mainImage?: Media; mainTag?: string | null; wideImage?: Media; wideTag?: string | null; smallImage?: Media; smallTag?: string | null; quoteLabel?: string | null; quoteMain?: string | null; quoteSub?: string | null; quoteLinkLabel?: string | null; quoteLink?: string | null; note?: string | null }
export type FfwProcessingBlock = { blockType: 'ffwProcessing'; eyebrow?: string | null; heading: string; lead?: string | null; steps?: { title: string; what?: string | null; why?: string | null; image?: Media; alt?: string | null }[] | null; note?: string | null }
export type FfwCommitmentBlock = { blockType: 'ffwCommitment'; eyebrow?: string | null; heading: string; wheelImage?: Media; points?: { text: string; icon?: 'scale' | 'leaf' | 'cog' | 'wheat' | 'pack' | null }[] | null }
export type FfwFoodsBlock = { blockType: 'ffwFoods'; eyebrow?: string | null; heading: string; lead?: string | null; families?: { title: string; meta?: string | null; products?: { name: string; description?: string | null; image?: Media; alt?: string | null }[] | null }[] | null; note?: string | null; ctaLabel?: string | null; ctaLink?: string | null }
export type FfwFarmersBlock = { blockType: 'ffwFarmers'; openEyebrow?: string | null; openHeading: string; openLead?: string | null; farmerImage?: Media; sourcingEyebrow?: string | null; sourcingHeading?: string | null; sourcingBody?: string | null; markerNote?: string | null; roleEyebrow?: string | null; roleHeading?: string | null; roleBody?: string | null; familyEyebrow?: string | null; familyHeading?: string | null; familyBody?: string | null; familyImage?: Media; imageCaption?: string | null }
export type FfwOrganicBlock = { blockType: 'ffwOrganic'; eyebrow?: string | null; heading: string; intro?: string | null; backgroundImage?: Media; aimLabel?: string | null; aimText?: string | null }
export type FfwPartnersBlock = { blockType: 'ffwPartners'; eyebrow?: string | null; heading: string; path?: { title: string; body?: string | null; here?: string | null }[] | null; bannerEyebrow?: string | null; bannerHeading?: string | null; bannerText?: string | null; bannerLabel?: string | null; bannerLink?: string | null; bannerImage?: Media }
export type FfwEnquiryBlock = { blockType: 'ffwEnquiry'; eyebrow?: string | null; heading: string; lead?: string | null; roles?: Text[] | null; interests?: Text[] | null; notice?: string | null; submitLabel?: string | null }

export type Block =
  | HeroBlock | ContentBlock | FeaturesBlock | StatsBlock | TestimonialsBlock | CTABlock
  | FfwHeroBlock | FfwMeetBlock | FfwProcessingBlock | FfwCommitmentBlock | FfwFoodsBlock
  | FfwFarmersBlock | FfwOrganicBlock | FfwPartnersBlock | FfwEnquiryBlock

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
