import type { IntlCapabilitiesBlock } from '@/lib/cms'
import { Arrow, Lines } from '@/components/intl/Lines'
import { mediaUrl } from '@/lib/media'

export function IntlCapabilities({ block }: { block: IntlCapabilitiesBlock }) {
  return (
    <div id="capabilities">
      <section aria-labelledby="cap-title" className="bg-white py-24 text-center lg:py-32">
        <div className="wrap max-w-4xl">
          {block.eyebrow && <p className="eyebrow justify-center">{block.eyebrow}</p>}
          <h2 id="cap-title" className="h2 rv">
            {block.heading}
            {block.softHeading && (<><br /><span className="soft">{block.softHeading}</span></>)}
          </h2>
          {block.lead && <p className="lead rv mx-auto mt-6 max-w-2xl">{block.lead}</p>}
          {block.forkNote && (
            <p className="rv mt-8 inline-flex items-center gap-4 text-left text-[0.9375rem] font-semibold text-navy">
              <svg width="64" height="36" viewBox="0 0 64 36" aria-hidden="true" className="flex-none">
                <path d="M2 18h18c8 0 10-12 18-12h24M20 18c8 0 10 12 18 12h24" fill="none" stroke="#345CFF" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="4" cy="18" r="4" fill="#0B1733" />
              </svg>
              <span>{block.forkNote}</span>
            </p>
          )}
        </div>
      </section>

      {block.modes?.map((m, i) => {
        const src = mediaUrl(m.image)
        const flip = i % 2 === 1
        return (
          <article key={i} id={m.label.toLowerCase()} aria-labelledby={`${m.label}-title`} className={`py-16 lg:py-24 ${i % 2 === 0 ? 'bg-cool' : 'bg-white'}`}>
            <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <figure className={`rv ${flip ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-navy-2">
                  {src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  ) : (
                    <div className="grid aspect-[4/3] place-items-center font-head text-7xl font-extrabold text-white/20">{m.number}</div>
                  )}
                </div>
                {m.caption && <figcaption className="mt-3 text-[0.8125rem] text-muted">{m.caption}</figcaption>}
              </figure>
              <div className="rv">
                <p className="mb-3 flex items-baseline gap-3 text-sm font-semibold tracking-[0.08em] text-blue uppercase">
                  <b className="font-head text-5xl font-extrabold tracking-tight text-navy" aria-hidden="true">{m.number}</b>
                  <span>{m.label}</span>
                </p>
                <h3 id={`${m.label}-title`} className="h3 mb-4">{m.title}</h3>
                <p className="text-muted">{m.body}</p>
                {!!m.discuss?.length && (
                  <>
                    <p className="mt-6 mb-3 border-t border-line pt-5 text-sm font-semibold tracking-wider text-navy uppercase">{m.discussHeading || 'Useful to discuss'}</p>
                    <ul className="mb-8 space-y-2.5">
                      {m.discuss.map((d, j) => (
                        <li key={j} className="flex gap-3 text-muted"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-blue" />{d.text}</li>
                      ))}
                    </ul>
                  </>
                )}
                {m.buttonLabel && <a className="btn btn-dark" href={m.buttonLink || '#contact'}>{m.buttonLabel} <Arrow /></a>}
                {m.altNote && (
                  <p className="mt-6 flex items-start gap-3 rounded-md border border-line bg-white p-4 text-sm text-muted">
                    <b className="rounded bg-blue-tint px-2 py-0.5 text-xs text-blue">OR</b><span>{m.altNote}</span>
                  </p>
                )}
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
