import type { IntlAboutBlock } from '@/lib/cms'
import { Arrow, Lines } from '@/components/intl/Lines'
import { Wordmark } from '@/components/intl/Wordmark'
import { mediaUrl } from '@/lib/media'

function Img({ m, alt, className }: { m: Parameters<typeof mediaUrl>[0]; alt?: string | null; className?: string }) {
  const src = mediaUrl(m)
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt={alt ?? ''} loading="lazy" className={className} /> : <div className={`bg-gradient-to-br from-blue-tint to-[#cfd9f7] ${className ?? ''}`} aria-hidden="true" />
}

export function IntlAbout({ block }: { block: IntlAboutBlock }) {
  return (
    <section id="about" aria-labelledby="about-title" className="sec bg-cool">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col justify-between gap-10">
          <div className="rv">
            {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
            <h2 id="about-title" className="h2"><Lines text={block.heading} /></h2>
            {block.body && <p className="mt-6 text-muted">{block.body}</p>}
          </div>
          <div className="rv flex gap-4">
            <Img m={block.tileImage} className="h-20 w-20 rounded-2xl object-cover md:h-28 md:w-28" />
            <span className="grid h-20 w-20 place-items-center rounded-2xl bg-navy text-white md:h-28 md:w-28" role="img" aria-label="Pattem Group">
              <Wordmark className="w-14 md:w-20" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          {!!block.images?.length && (
            <div className="grid gap-4 sm:grid-cols-2">
              {block.images.map((it, i) => (
                <figure key={i} className="rv overflow-hidden rounded-xl">
                  <Img m={it.image} alt={it.alt} className="aspect-[4/3] w-full object-cover" />
                </figure>
              ))}
            </div>
          )}
          <div className="rv border-t-2 border-navy pt-8">
            <p className="font-head text-2xl leading-snug tracking-tight text-muted md:text-3xl">
              {block.statement} {block.statementEmphasis && <strong className="font-bold text-navy">{block.statementEmphasis}</strong>} {block.statementEnd}
            </p>
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
              <p className="text-sm text-muted">{block.footLabel}</p>
              <a href={block.footLink || '#contact'} aria-label="Plan your next shipment" className="grid h-12 w-12 flex-none place-items-center rounded-full bg-navy text-white no-underline transition-colors hover:bg-blue"><Arrow size={20} /></a>
            </div>
            {block.note && <p className="mt-3 text-xs text-muted">{block.note}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
