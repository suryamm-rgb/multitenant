import { Arrow, Img } from '@/components/ffw/Img'
import type { FfwHeroBlock } from '@/lib/cms'
import { mediaUrl } from '@/lib/media'

export function FfwHero({ block: b }: { block: FfwHeroBlock }) {
  const has = !!mediaUrl(b.backgroundImage)
  const label = [b.line1, b.line2Italic, b.line2, b.line3, b.line3Emphasis].filter(Boolean).join(' ')
  return (
    <section id="top" aria-labelledby="h1" className="relative isolate flex min-h-svh items-center overflow-hidden pt-[calc(72px+clamp(24px,5vw,72px))] pb-[clamp(48px,7vw,96px)] text-white max-lg:items-end">
      <div className={`absolute inset-0 -z-20 ${has ? '' : 'hero-bg-fallback'}`}>
        <Img media={b.backgroundImage} alt={b.imageAlt} eager className="hero-img" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(24_16_12/.88)_0%,rgb(24_16_12/.66)_28%,rgb(24_16_12/.2)_52%,transparent_70%),linear-gradient(0deg,rgb(24_16_12/.45),transparent_35%)] max-lg:bg-[linear-gradient(0deg,rgb(24_16_12/.92)_0%,rgb(24_16_12/.7)_55%,rgb(24_16_12/.25)_100%)]" />
      <div className="wrap">
        <div className="max-w-[44rem]">
          <h1 id="h1" aria-label={label} className="grid gap-[0.18em] text-[clamp(2.15rem,4.3vw,3.9rem)] leading-[1.04] font-normal">
            <span className="hl" style={{ animationDelay: '.05s' }} aria-hidden="true">{b.line1}</span>
            {(b.line2Italic || b.line2) && (
              <span className="hl" style={{ animationDelay: '.15s' }} aria-hidden="true">
                {b.line2Italic && <i className="mr-[0.12em] font-light text-[#f0b9a5]">{b.line2Italic}</i>}
                {b.line2}
              </span>
            )}
            {(b.line3 || b.line3Emphasis) && (
              <span className="hl text-[1.22em] font-bold md:pl-[1.4em]" style={{ animationDelay: '.35s' }} aria-hidden="true">
                {b.line3} {b.line3Emphasis && <b className="italic underline decoration-[#e7a58f] decoration-[0.07em] underline-offset-[0.14em]">{b.line3Emphasis}</b>}
              </span>
            )}
          </h1>
          {b.description && <p className="rv mt-8 max-w-[30em] text-[1.0625rem] text-white/85">{b.description}</p>}
          <div className="rv mt-10 flex flex-wrap gap-4">
            {b.primaryLabel && (
              <a className="btn light" href={b.primaryLink || '#partner'}>
                {b.primaryLabel} <Arrow />
              </a>
            )}
            {b.secondaryLabel && (
              <a className="btn light ghost" href={b.secondaryLink || '#meet'}>
                {b.secondaryLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
