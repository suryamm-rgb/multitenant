export type Media = { url?: string | null; alt?: string | null } | string | null | undefined

const CMS_PUBLIC = process.env.NEXT_PUBLIC_CMS_URL ?? 'http://localhost:3000'

/** Absolute URL of an uploaded file served by the CMS (relation must be populated). */
export function mediaUrl(m: Media): string | null {
  if (!m || typeof m === 'string' || !m.url) return null
  return m.url.startsWith('http') ? m.url : `${CMS_PUBLIC}${m.url}`
}
