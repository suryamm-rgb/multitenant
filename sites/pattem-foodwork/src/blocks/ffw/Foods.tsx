import { Img } from '@/components/ffw/Img'
import type { FfwFoodsBlock } from '@/lib/cms'

export function FfwFoods({ block: b }: { block: FfwFoodsBlock }) {
  return (
    <section id="foods" aria-labelledby="foods-h" className="sec bg-paper-deep">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
            <h2 id="foods-h" className="rv mt-6 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">{b.heading}</h2>
          </div>
          {b.lead && <p className="rv text-lg text-muted lg:col-span-5">{b.lead}</p>}
        </div>
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-12 lg:gap-x-8">
          {b.families?.map((f, fi) => {
            const staples = fi === 0
            return (
              <div key={fi} className={`grid gap-6 ${staples ? 'sm:grid-cols-2 lg:col-span-7' : 'lg:col-span-4 lg:col-start-9 lg:mt-24'}`}>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3 sm:col-span-full">
                  <h3 className="text-2xl">{f.title}</h3>
                  {f.meta && <span className="text-sm text-muted">{f.meta}</span>}
                </div>
                {f.products?.map((p, pi) => (
                  <article key={pi} className={`rv ${staples && pi === 1 ? 'sm:mt-24' : ''}`}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#ddd6c7]">
                      <Img media={p.image} alt={p.alt ?? p.name} />
                    </div>
                    <h4 className="mt-4 text-xl">{p.name}</h4>
                    {p.description && <p className="mt-2 max-w-[24em] text-muted">{p.description}</p>}
                  </article>
                ))}
              </div>
            )
          })}
        </div>
        <p className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6 text-sm text-muted">
          <span>{b.note}</span>
          {b.ctaLabel && <a href={b.ctaLink || '#partner'} className="border-b-[1.5px] border-ink font-semibold text-ink no-underline">{b.ctaLabel}</a>}
        </p>
      </div>
    </section>
  )
}
