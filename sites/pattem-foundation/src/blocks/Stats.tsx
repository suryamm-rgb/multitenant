import type { StatsBlock } from '@/lib/cms'

export function Stats({ block }: { block: StatsBlock }) {
  return (
    <section className="mx-auto max-w-5xl px-8 py-16">
      {block.heading && <h3 className="reveal mb-10 text-center text-3xl font-bold">{block.heading}</h3>}
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {block.items?.map((item, i) => (
          <div key={i} className="reveal text-center" style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="text-5xl font-black" style={{ color: 'var(--accent)' }}>{item.value}</div>
            <div className="mt-2 opacity-75">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
