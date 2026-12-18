import type { CTABlock } from '@/lib/cms'

export function CTA({ block }: { block: CTABlock }) {
  return (
    <section className="reveal px-8 py-20 text-center text-white" style={{ background: 'var(--accent)' }}>
      <h3 className="text-4xl font-bold">{block.heading}</h3>
      {block.text && <p className="mx-auto mt-3 max-w-xl text-lg opacity-90">{block.text}</p>}
      <a
        className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
        href={block.buttonLink}
      >
        {block.buttonLabel}
      </a>
    </section>
  )
}
