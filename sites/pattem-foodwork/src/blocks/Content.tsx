import type { ContentBlock } from '@/lib/cms'

export function Content({ block }: { block: ContentBlock }) {
  return (
    <section className="reveal mx-auto max-w-3xl px-8 py-16">
      {block.heading && <h3 className="mb-4 text-3xl font-bold">{block.heading}</h3>}
      <p className="whitespace-pre-line text-lg leading-relaxed opacity-85">{block.body}</p>
    </section>
  )
}
