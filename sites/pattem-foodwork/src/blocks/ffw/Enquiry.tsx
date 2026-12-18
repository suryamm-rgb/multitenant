import { EnquiryForm } from '@/components/ffw/EnquiryForm'
import type { FfwEnquiryBlock } from '@/lib/cms'

export function FfwEnquiry({ block: b }: { block: FfwEnquiryBlock }) {
  return (
    <section id="enquire" aria-labelledby="enq-h" className="sec dark-sec">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12">
        <div id="partner" className="lg:sticky lg:top-28 lg:col-span-5">
          {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
          <h2 id="enq-h" className="rv mt-6 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">{b.heading}</h2>
          {b.lead && <p className="rv mt-8 max-w-[28em] text-lg text-paper/80">{b.lead}</p>}
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <EnquiryForm
            roles={(b.roles ?? []).map((r) => r.text)}
            interests={(b.interests ?? []).map((r) => r.text)}
            notice={b.notice}
            submitLabel={b.submitLabel}
          />
        </div>
      </div>
    </section>
  )
}
