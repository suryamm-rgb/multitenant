import type { IntlTradeSupportBlock } from '@/lib/cms'
import { tradeDiagram } from '@/components/intl/art'

export function IntlTradeSupport({ block }: { block: IntlTradeSupportBlock }) {
  return (
    <section id="trade-support" aria-labelledby="sup-title" className="on-dark sec bg-navy text-on-dark">
      <div className="wrap">
        <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <div>
            {block.eyebrow && <p className="eyebrow rv">{block.eyebrow}</p>}
            <h2 id="sup-title" className="h2 rv">
              {block.heading}
              {block.softHeading && (<><br /><span className="soft">{block.softHeading}</span></>)}
            </h2>
          </div>
          {block.lead && <p className="lead rv">{block.lead}</p>}
        </div>

        <figure className="mb-10 hidden md:block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tradeDiagram }} />

        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {block.items?.map((it, i) => (
            <li key={i} className="rv border-t border-white/15 pt-6">
              <span className="mb-4 block font-head text-sm font-bold tracking-widest text-blue-soft">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h3 mb-3 !text-xl text-white">{it.title}</h3>
              <p className="text-[0.9375rem] text-muted-dark">{it.body}</p>
            </li>
          ))}
        </ul>
        {block.note && <p className="mt-14 max-w-3xl border-l-2 border-blue pl-5 text-sm text-muted-dark">{block.note}</p>}
      </div>
    </section>
  )
}
