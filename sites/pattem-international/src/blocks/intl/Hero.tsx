import type { IntlHeroBlock } from '@/lib/cms'
import { Arrow } from '@/components/intl/Lines'
import { Dust } from '@/components/intl/Dust'
import { mediaUrl } from '@/lib/media'

export function IntlHero({ block }: { block: IntlHeroBlock }) {
  const bg = mediaUrl(block.backgroundImage)
  const lines = block.headlineLines ?? []
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[560px] flex-col justify-center overflow-hidden bg-navy-3 text-white" style={{ height: '100svh' }}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {bg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bg} alt="" className="h-full w-full object-cover" />
        ) : (
          <>
            <div className="absolute -top-1/4 -right-1/4 h-[80vmax] w-[80vmax] rounded-full bg-blue/40 blur-[120px]" style={{ animation: 'drift 14s ease-in-out infinite' }} />
            <div className="absolute -bottom-1/3 -left-1/4 h-[70vmax] w-[70vmax] rounded-full bg-navy-2 blur-[100px]" style={{ animation: 'drift 18s ease-in-out infinite reverse' }} />
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-3/90 via-navy-3/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-3 to-transparent" />
      </div>
      <Dust />

      <div className="wrap relative z-10 pt-20">
        <div className="max-w-[46rem]">
          <h1 id="hero-title" className="mb-6 font-semibold leading-[1.02] tracking-[-0.035em]" style={{ fontSize: 'clamp(2rem, min(0.9rem + 3.3vw, 7.4vh), 4.375rem)' }}>
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <span className={`ln-in ${i === 1 ? 'text-blue-soft' : ''}`} style={{ animationDelay: `${0.3 + i * 0.14}s` }}>{l.text}</span>
              </span>
            ))}
          </h1>
          {block.lede && <p className="fade-in mb-8 max-w-xl text-[1.0625rem] leading-relaxed text-[#d3dbee]" style={{ animationDelay: '0.7s' }}>{block.lede}</p>}
          <div className="fade-in flex flex-wrap items-center gap-6" style={{ animationDelay: '0.85s' }}>
            {block.primaryLabel && (
              <a className="btn btn-glass" href={block.primaryLink || '#contact'}>{block.primaryLabel} <Arrow /></a>
            )}
            {block.secondaryLabel && (
              <a className="hidden border-b-2 border-blue-soft pb-1 font-semibold text-white no-underline min-[481px]:inline" href={block.secondaryLink || '#capabilities'}>{block.secondaryLabel}</a>
            )}
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/80 no-underline md:flex">
        <span className="relative block h-9 w-[22px] rounded-full border-2 border-white/60" aria-hidden="true">
          <i className="absolute top-1.5 left-1/2 h-1.5 w-[3px] -translate-x-1/2 rounded bg-white" style={{ animation: 'cueDrop 1.6s ease-in infinite' }} />
        </span>
        Scroll
      </a>
    </section>
  )
}
