import { Img } from '@/components/ffw/Img'
import type { FfwFarmersBlock } from '@/lib/cms'

/** Farmers to family: opening photo, sourcing, role of Foodworks, family table. Static flow (no pinned animation). */
export function FfwFarmers({ block: b }: { block: FfwFarmersBlock }) {
  return (
    <section id="kitchens" aria-labelledby="ftf-h">
      <div className="ph relative flex min-h-[min(88svh,860px)] justify-center overflow-hidden text-center">
        <Img media={b.farmerImage} alt="Illustrative image of a farmer" className="object-[50%_62%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(245_241_232/.94)_0,rgb(245_241_232/.7)_22%,rgb(245_241_232/.25)_42%,transparent_55%)]" />
        <div className="relative z-10 flex flex-col items-center px-6 pt-[calc(72px+clamp(28px,5vw,56px))]">
          {b.openEyebrow && <p className="eyebrow justify-center text-brand">{b.openEyebrow}</p>}
          <h2 id="ftf-h" className="rv mx-auto mt-6 max-w-[14em] text-[clamp(2.4rem,4.9vw,4.9rem)] leading-[1.05]">{b.openHeading}</h2>
          {b.openLead && <p className="rv mx-auto mt-6 max-w-[30em] text-lg text-[#3d352c]">{b.openLead}</p>}
        </div>
        <p className="absolute right-6 bottom-4 z-10 text-xs text-[#2a241d]">{b.imageCaption}</p>
      </div>

      <div className="wrap grid items-center gap-10 py-[clamp(56px,8vw,112px)] lg:grid-cols-12">
        <div className="relative mx-auto aspect-[9/10] w-full max-w-[420px] lg:col-span-6" role="img" aria-label="Dotted map of India with illustrative markers">
          <div className="dots absolute inset-0 rounded-full [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)]" />
          {[[38, 26], [52, 40], [30, 52], [62, 58], [44, 70], [70, 34]].map(([x, y], i) => (
            <span key={i} className="absolute h-3 w-3 -translate-1/2 rounded-full bg-brand shadow-[0_0_0_8px_rgb(139_58_46/.18)]" style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          {b.sourcingEyebrow && <p className="eyebrow text-brand">{b.sourcingEyebrow}</p>}
          <h3 className="rv mt-4 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">{b.sourcingHeading}</h3>
          <p className="rv mt-6 max-w-[34em] text-lg text-[#3d352c]">{b.sourcingBody}</p>
        </div>
        {b.markerNote && <p className="text-sm text-muted lg:col-span-full">{b.markerNote}</p>}
      </div>

      <div className="px-6 pb-[clamp(56px,8vw,112px)] text-center">
        <div className="mx-auto max-w-[760px]">
          <span className="mx-auto mb-8 block h-32 w-32 rounded-full bg-brand" aria-hidden="true" />
          {b.roleEyebrow && <p className="eyebrow justify-center text-brand">{b.roleEyebrow}</p>}
          <h3 className="rv mt-4 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">{b.roleHeading}</h3>
          <p className="rv mx-auto mt-6 max-w-[34em] text-lg text-[#3d352c]">{b.roleBody}</p>
        </div>
      </div>

      <div className="relative min-h-[min(92svh,880px)] overflow-hidden bg-[#d8cfbd]">
        <Img media={b.familyImage} alt="Illustrative image of a family sharing a meal" className="object-[62%_50%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(23_17_12/.66)_0,rgb(23_17_12/.42)_28%,transparent_58%)]" />
        <div className="relative z-10 flex min-h-[inherit] flex-col justify-center px-[clamp(20px,4vw,64px)] py-20 text-[#fff5e5] md:max-w-[36rem]">
          {b.familyEyebrow && <p className="eyebrow !text-[#fff5e5]">{b.familyEyebrow}</p>}
          <h3 className="rv mt-4 text-[clamp(2.4rem,4.6vw,4.5rem)] leading-[1.05]">{b.familyHeading}</h3>
          <p className="rv mt-6 max-w-[24em] text-lg">{b.familyBody}</p>
        </div>
        <p className="absolute right-6 bottom-4 z-10 text-xs text-[#fff5e5]">{b.imageCaption}</p>
      </div>
    </section>
  )
}
