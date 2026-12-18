import { mediaUrl, type Media } from '@/lib/media'

/** Fills its (relative, overflow-hidden) parent with the uploaded image, or nothing when none. */
export function Img({ media, alt, className = '', eager }: { media: Media; alt?: string | null; className?: string; eager?: boolean }) {
  const src = mediaUrl(media)
  if (!src) return null
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt ?? ''} loading={eager ? 'eager' : 'lazy'} className={`absolute inset-0 h-full w-full object-cover ${className}`} />
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
