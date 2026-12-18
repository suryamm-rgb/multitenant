import { Img } from '@/components/ffw/Img'
import type { FfwOrganicBlock } from '@/lib/cms'

export function FfwOrganic({ block: b }: { block: FfwOrganicBlock }) {
  return (
    <section id="organic" aria-labelledby="og-h" className="bg-[#1a1612] text-[#f1ebdd]">
      <div className="ph-dark relative overflow-hidden">
        <Img media={b.backgroundImage} alt="" className="object-[right_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(26_24_21/.74)_0,rgb(26_24_21/.58)_26%,rgb(26_24_21/.28)_44%,transparent_60%)]" />
        <div className="wrap relative z-10 py-[clamp(72px,10vw,140px)]">
          <div className="max-w-[min(50vw,720px)] max-lg:max-w-none">
            {b.eyebrow && <p className="eyebrow !text-[#d9c3a3]">{b.eyebrow}</p>}
            <h2 id="og-h" className="rv mt-5 text-[clamp(1.9rem,3.4vw,3.4rem)] leading-[1.06] text-[#f6f0e3]">{b.heading}</h2>
            <p className="rv mt-8 max-w-[34em] text-[clamp(1rem,1.4vw,1.3rem)] leading-[1.65] text-[rgb(246_240_227/.94)]">{b.intro}</p>
          </div>
        </div>
      </div>
      {b.aimText && (
        <div className="bg-brand text-center text-[#fff5e5]">
          <div className="wrap flex flex-col items-center gap-2 py-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#f0cfc0] uppercase">{b.aimLabel}</p>
            <p className="max-w-[34em] font-serif text-[clamp(1.1rem,1.9vw,1.9rem)] leading-[1.3] text-balance">{b.aimText}</p>
          </div>
        </div>
      )}
    </section>
  )
}
