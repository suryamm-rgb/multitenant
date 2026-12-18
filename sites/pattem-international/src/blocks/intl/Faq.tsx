import type { IntlFaqBlock } from '@/lib/cms'

export function IntlFaq({ block }: { block: IntlFaqBlock }) {
  return (
    <section id="questions" aria-labelledby="faq-title" className="sec bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          {block.eyebrow && <p className="eyebrow rv">{block.eyebrow}</p>}
          <h2 id="faq-title" className="h2 rv">
            {block.heading}{' '}
            {block.headingUnderlined && <span className="underline decoration-blue decoration-[6px] underline-offset-[10px]">{block.headingUnderlined}</span>}
          </h2>
          {block.lead && <p className="lead rv mt-6">{block.lead}</p>}
        </div>
        <div className="rv divide-y divide-line border-y border-line">
          {block.items?.map((it, i) => (
            <details key={i} open={!!it.open} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-head text-lg leading-snug font-bold [&::-webkit-details-marker]:hidden">
                <span>{it.question}</span>
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-blue-tint text-blue" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M5 12h14" /><path className="origin-center transition-transform group-open:scale-y-0" d="M12 5v14" />
                  </svg>
                </span>
              </summary>
              <div className="pb-6 text-muted"><p>{it.answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
