import type { FeaturesBlock } from '@/lib/cms'

export function Features({ block }: { block: FeaturesBlock }) {
  return (
    <section className="mx-auto max-w-5xl px-8 py-16">
      {block.heading && <h3 className="reveal mb-8 text-center text-3xl font-bold">{block.heading}</h3>}
      <div className="grid gap-6 md:grid-cols-3">
        {block.items?.map((item, i) => (
          <div
            key={i}
            className="reveal rounded-2xl border border-current/15 p-6"
            style={{ borderTop: '4px solid var(--accent)', animationDelay: `${i * 0.12}s` }}
          >
            <h4 className="text-xl font-semibold">{item.title}</h4>
            {item.description && <p className="mt-2 opacity-75">{item.description}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
