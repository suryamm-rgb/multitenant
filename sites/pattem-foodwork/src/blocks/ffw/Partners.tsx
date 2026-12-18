import { Arrow, Img } from '@/components/ffw/Img'
import type { FfwPartnersBlock } from '@/lib/cms'

export function FfwPartners({ block: b }: { block: FfwPartnersBlock }) {
  return (
    <section id="partners" aria-labelledby="part-h" className="sec pb-0">
      <div className="wrap">
        {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
        <h2 id="part-h" className="rv mt-6 max-w-[12em] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">{b.heading}</h2>
        <ol className="mt-20 grid gap-12 md:grid-cols-5 md:gap-x-10">
          {b.path?.map((s, i) => (
            <li key={i} className="rv">
              <span className="block border-b-2 border-ink/30 pb-4 text-xl font-medium text-brand">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 max-w-[9em] font-sans text-lg font-semibold">{s.title}</h3>
              <p className="mt-2.5 max-w-[17em] text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
              {s.here && <span className="mt-3.5 block text-[0.7rem] font-semibold tracking-[0.08em] text-brand uppercase">{s.here}</span>}
            </li>
          ))}
        </ol>
      </div>
      <div className="ph relative mt-24 min-h-[clamp(520px,62vw,820px)] overflow-hidden">
        <Img media={b.bannerImage} alt="Illustrative retail aisle" className="object-[50%_60%]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_30%,rgb(245_241_232/.92)_0,rgb(245_241_232/.72)_45%,transparent_100%)]" />
        <div className="rv relative z-10 mx-auto flex max-w-[680px] flex-col items-center px-6 pt-[clamp(56px,8vw,112px)] text-center">
          {b.bannerEyebrow && <p className="eyebrow justify-center">{b.bannerEyebrow}</p>}
          <h3 className="mt-6 text-[clamp(2.1rem,4.6vw,4.1rem)] leading-[1.05]">{b.bannerHeading}</h3>
          <p className="mt-6 max-w-[30em] text-lg">{b.bannerText}</p>
          {b.bannerLabel && <a className="btn mt-8" href={b.bannerLink || '#enquire'}>{b.bannerLabel} <Arrow /></a>}
        </div>
      </div>
    </section>
  )
}
