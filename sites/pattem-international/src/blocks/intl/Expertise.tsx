import type { IntlExpertiseBlock } from '@/lib/cms'
import { Arrow } from '@/components/intl/Lines'
import { art } from '@/components/intl/art'

// grid placement + illustration position per tile (matches the design's 12-column bento)
const spans = ['md:col-span-8', 'md:col-span-4', 'md:col-span-4', 'md:col-span-8', 'md:col-span-4', 'md:col-span-8']
const artPos = [
  'md:absolute md:top-5 md:right-4 md:bottom-5 md:flex md:w-[54%] md:max-w-[430px] md:items-center',
  'md:absolute md:right-5 md:bottom-3.5 md:w-[62%] md:max-w-[210px]',
  'md:absolute md:right-3.5 md:bottom-2.5 md:w-[58%] md:max-w-[200px]',
  'md:absolute md:right-7 md:bottom-5 md:w-[58%] md:max-w-[430px]',
  'md:absolute md:-right-9 md:-bottom-7 md:w-[88%] md:max-w-[380px]',
  'md:absolute md:-right-3.5 md:-bottom-1.5 md:w-[60%] md:max-w-[440px]',
]

export function IntlExpertise({ block }: { block: IntlExpertiseBlock }) {
  return (
    <section id="expertise" aria-labelledby="xp-title" className="sec bg-white">
      <div className="wrap">
        <div className="mb-16">
          {block.eyebrow && <p className="eyebrow rv">{block.eyebrow}</p>}
          <h2 id="xp-title" className="h2 rv max-w-[18ch]">{block.heading}</h2>
          <div className="rv mt-12 grid gap-10 text-muted md:grid-cols-3">
            {block.paragraphs?.map((p, i) => <p key={i}>{p.text}</p>)}
            {block.ctaLabel && (
              <div><a className="btn btn-dark" href={block.ctaLink || '#contact'}>{block.ctaLabel} <Arrow /></a></div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {block.tiles?.map((t, i) => (
            <article key={i} className={`rv group relative isolate flex min-h-[380px] flex-col overflow-hidden rounded-3xl bg-[#eef2fb] p-9 ${spans[i % spans.length]}`}>
              <h3 className="mb-3.5 max-w-[14em] font-head font-bold leading-[1.08] tracking-[-0.025em]" style={{ fontSize: 'clamp(1.5rem, 1.15rem + 1vw, 2.125rem)' }}>{t.title}</h3>
              <p className={`relative z-[2] max-w-[25rem] text-[0.9375rem] leading-relaxed text-muted ${[0, 3, 5].includes(i) ? 'md:max-w-[42%]' : ''}`}>{t.body}</p>
              <div
                className={`xp-art pointer-events-none z-[1] mx-auto mt-6 w-full max-w-[340px] transition-transform duration-500 group-hover:-translate-y-1.5 md:mx-0 md:mt-0 ${artPos[i % artPos.length]}`}
                dangerouslySetInnerHTML={{ __html: art[t.art] ?? '' }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
