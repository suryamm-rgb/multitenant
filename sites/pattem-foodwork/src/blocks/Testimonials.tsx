import type { TestimonialsBlock } from '@/lib/cms'

export function Testimonials({ block }: { block: TestimonialsBlock }) {
  return (
    <section className="mx-auto max-w-5xl px-8 py-16">
      {block.heading && <h3 className="reveal mb-8 text-center text-3xl font-bold">{block.heading}</h3>}
      <div className="grid gap-6 md:grid-cols-2">
        {block.items?.map((item, i) => (
          <figure
            key={i}
            className="reveal rounded-2xl border border-current/15 p-6"
            style={{ animationDelay: `${i * 0.12}s` }}
          >
            <blockquote className="text-lg leading-relaxed">&ldquo;{item.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm opacity-75">
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>{item.author}</span>
              {item.role && <span> · {item.role}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
