import { Arrow, Img } from '@/components/ffw/Img'
import type { FfwMeetBlock } from '@/lib/cms'

function Tag({ children }: { children?: string | null }) {
  if (!children) return null
  return <figcaption className="absolute bottom-3.5 left-3.5 rounded-full bg-[rgb(255_250_244/.88)] px-3.5 py-1.5 text-xs font-semibold tracking-wide backdrop-blur">{children}</figcaption>
}

export function FfwMeet({ block: b }: { block: FfwMeetBlock }) {
  return (
    <section id="meet" aria-labelledby="meet-h" className="sec">
      <div className="wrap">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pr-12">
            {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
            <h2 id="meet-h" className="rv mt-6 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">{b.heading}</h2>
            <div className="rv mt-8 grid gap-5 text-lg leading-relaxed [&>p:not(:first-child)]:text-muted">
              {b.paragraphs?.map((p, i) => <p key={i}>{p.text}</p>)}
              {b.badge && <span className="mt-4 inline-flex border-t border-line pt-4 text-sm font-semibold">{b.badge}</span>}
            </div>
          </div>
          <figure className="rv ph relative min-h-[380px] overflow-hidden rounded-[22px] lg:col-span-6 lg:col-start-7 lg:min-h-[520px]">
            <Img media={b.mainImage} alt={b.mainTag} className="object-[50%_28%]" />
            <Tag>{b.mainTag}</Tag>
          </figure>
        </div>
        <div className="mt-6 grid gap-6 md:h-[clamp(280px,29vw,400px)] md:grid-cols-12">
          <figure className="rv ph relative min-h-[240px] overflow-hidden rounded-[22px] md:col-span-4">
            <Img media={b.wideImage} alt={b.wideTag} />
            <Tag>{b.wideTag}</Tag>
          </figure>
          <blockquote className="rv quote-tile relative flex min-h-[220px] flex-col justify-end gap-3 overflow-hidden rounded-[22px] p-7 text-white md:col-span-4">
            {b.quoteLabel && <span className="text-[0.7rem] font-semibold tracking-[0.14em] text-[#f0b9a5] uppercase">{b.quoteLabel}</span>}
            <span className="font-serif text-[clamp(1.05rem,1.6vw,1.5rem)] leading-tight">{b.quoteMain}</span>
            {b.quoteSub && <span className="text-sm leading-snug text-[rgb(255_244_234/.9)]">{b.quoteSub}</span>}
            {b.quoteLinkLabel && (
              <a href={b.quoteLink || '#processing'} className="inline-flex items-center gap-1.5 self-start border-b border-white/55 pb-1 text-[0.8rem] font-semibold no-underline hover:border-white">
                {b.quoteLinkLabel} <Arrow />
              </a>
            )}
          </blockquote>
          <figure className="rv ph relative min-h-[240px] overflow-hidden rounded-[22px] md:col-span-4">
            <Img media={b.smallImage} alt={b.smallTag} />
            <Tag>{b.smallTag}</Tag>
          </figure>
        </div>
        {b.note && <p className="mt-6 text-[0.8rem] text-muted">{b.note}</p>}
      </div>
    </section>
  )
}
