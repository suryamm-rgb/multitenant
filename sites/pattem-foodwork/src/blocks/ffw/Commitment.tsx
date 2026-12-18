import { Img } from '@/components/ffw/Img'
import type { FfwCommitmentBlock } from '@/lib/cms'
import { mediaUrl } from '@/lib/media'

const icons: Record<string, string> = {
  scale: 'M16 5v21M9 26h14M6 9h20M6 9l-3.5 8a3.5 3.5 0 0 0 7 0L6 9zM26 9l-3.5 8a3.5 3.5 0 0 0 7 0L26 9z',
  leaf: 'M16 28V12M16 12c-3-1-4.5-3.5-4.5-6.5 3 1 4.5 3.5 4.5 6.5zM16 12c3-1 4.5-3.5 4.5-6.5-3 1-4.5 3.5-4.5 6.5zM16 20c-3-1-4.5-3.5-4.5-6.5 3 1 4.5 3.5 4.5 6.5zM16 20c3-1 4.5-3.5 4.5-6.5-3 1-4.5 3.5-4.5 6.5z',
  cog: 'M16 11.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M24.5 7.5l-2.8 2.8M10.3 21.7l-2.8 2.8',
  wheat: 'M16 27V10M16 27l-7-14M16 27l7-14M16 27L5 17M16 27l11-10M10 27h12',
  pack: 'M8 6h16l-1 4 2 3v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V13l2-3-1-4zM8 10h16',
}

export function FfwCommitment({ block: b }: { block: FfwCommitmentBlock }) {
  const hasWheel = !!mediaUrl(b.wheelImage)
  return (
    <section id="care" aria-labelledby="care-h" className="sec flex items-center overflow-hidden bg-[radial-gradient(55%_60%_at_50%_44%,rgb(255_244_236/.9)_0%,transparent_72%),linear-gradient(165deg,#f4ded3_0%,#ebcabb_55%,#e0b3a1_100%)] text-[#3b130c]">
      <div className="wrap">
        <div className="mx-auto max-w-[1100px] text-center">
          {b.eyebrow && <p className="eyebrow justify-center !text-[#3b130c] before:hidden">{b.eyebrow}</p>}
          <h2 id="care-h" className="rv mx-auto mt-4 max-w-[14em] text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] font-bold">{b.heading}</h2>
          {hasWheel && (
            <div className="relative mx-auto mt-8 h-56 w-56 overflow-hidden rounded-full">
              <Img media={b.wheelImage} alt="" />
            </div>
          )}
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-5">
            {b.points?.map((p, i) => (
              <li key={i} className="rv flex flex-col items-center gap-3.5 text-base leading-snug font-semibold">
                <span className="grid h-16 w-16 place-items-center rounded-full border-[1.5px] border-[#3b130c] bg-[rgb(255_244_232/.55)]">
                  <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={icons[p.icon ?? 'scale']} />
                  </svg>
                </span>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
