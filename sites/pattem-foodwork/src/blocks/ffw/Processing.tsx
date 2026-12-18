import { Processing } from '@/components/ffw/Processing'
import type { FfwProcessingBlock } from '@/lib/cms'
import { mediaUrl } from '@/lib/media'

export function FfwProcessing({ block: b }: { block: FfwProcessingBlock }) {
  const steps = (b.steps ?? []).map((s, i) => ({
    n: String(i + 1).padStart(2, '0'),
    title: s.title,
    what: s.what,
    why: s.why,
    src: mediaUrl(s.image),
    alt: s.alt ?? '',
  }))
  return (
    <section id="processing" aria-labelledby="proc-h" className="sec pb-0">
      <div className="wrap">
        <div className="flex flex-col items-center gap-6 text-center">
          {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
          <h2 id="proc-h" className="rv max-w-[16em] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">{b.heading}</h2>
          {b.lead && <p className="rv max-w-[38em] text-lg text-muted">{b.lead}</p>}
        </div>
        <Processing steps={steps} note={b.note} />
      </div>
    </section>
  )
}
