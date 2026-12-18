import type { IntlEnquiryBlock } from '@/lib/cms'
import { EnquiryForm } from '@/components/intl/EnquiryForm'

export function IntlEnquiry({ block }: { block: IntlEnquiryBlock }) {
  return (
    <section id="contact" aria-labelledby="enq-title" className="on-dark sec bg-navy text-on-dark">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          {block.eyebrow && <p className="eyebrow rv">{block.eyebrow}</p>}
          <h2 id="enq-title" className="h2 rv">{block.heading}</h2>
          {block.lead && <p className="lead rv mt-6">{block.lead}</p>}
        </div>
        <EnquiryForm notice={block.notice} submitLabel={block.submitLabel} />
      </div>
    </section>
  )
}
