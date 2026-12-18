import type { IntlAudiencesBlock } from '@/lib/cms'
import { Arrow } from '@/components/intl/Lines'

export function IntlAudiences({ block }: { block: IntlAudiencesBlock }) {
  return (
    <section id="who-we-serve" aria-labelledby="aud-title" className="sec bg-white">
      <div className="wrap">
        <div className="mb-14 max-w-3xl">
          {block.eyebrow && <p className="eyebrow rv">{block.eyebrow}</p>}
          <h2 id="aud-title" className="h2 rv">
            {block.heading}
            {block.softHeading && (<><br /><span className="soft">{block.softHeading}</span></>)}
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {block.cards?.map((c, i) => {
            const exp = c.direction !== 'buyer'
            return (
              <article key={i} className="rv flex flex-col rounded-md border border-line bg-gradient-to-b from-[#f3f6ff] to-white p-8 md:p-10">
                {c.tag && <p className="mb-7 text-[0.8125rem] font-semibold tracking-[0.08em] text-blue uppercase">{c.tag}</p>}
                <div className="relative mb-9 h-11" aria-hidden="true">
                  <span className="absolute top-[13px] right-[7px] left-[7px] h-0.5 bg-line">
                    <span className={`absolute -top-px h-[3px] w-1/2 bg-blue ${exp ? 'left-0' : 'right-0'}`} />
                  </span>
                  <span className={`absolute top-[7px] left-0 h-3.5 w-3.5 rounded-full border-2 ${exp ? 'border-blue bg-blue' : 'border-navy bg-white'}`} />
                  <span className={`absolute top-[7px] right-0 h-3.5 w-3.5 rounded-full border-2 ${exp ? 'border-navy bg-white' : 'border-blue bg-blue'}`} />
                  <span className={`absolute bottom-0 left-0 text-xs font-semibold tracking-wider uppercase ${exp ? 'text-ink' : 'text-muted'}`}>{c.fromLabel}</span>
                  <span className={`absolute right-0 bottom-0 text-xs font-semibold tracking-wider uppercase ${exp ? 'text-muted' : 'text-ink'}`}>{c.toLabel}</span>
                </div>
                <h3 className="h3 mb-3">{c.title}</h3>
                <p className="mb-8 text-muted">{c.body}</p>
                {c.buttonLabel && <a className="btn btn-dark mt-auto self-start" href={c.buttonLink || '#contact'}>{c.buttonLabel} <Arrow /></a>}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
