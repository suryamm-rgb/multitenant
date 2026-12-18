import type { HeroBlock } from '@/lib/cms'

export function Hero({ block }: { block: HeroBlock }) {
  return (
    <section className="reveal mx-auto max-w-4xl px-8 py-24 text-center">
      <h2 className="text-5xl font-bold md:text-6xl">{block.heading}</h2>
      {block.subheading && <p className="mt-4 text-xl opacity-75">{block.subheading}</p>}
      {block.buttonLabel && (
        <a
          className="mt-8 inline-block rounded-full px-6 py-3 font-semibold text-white transition hover:scale-105"
          style={{ background: 'var(--accent)' }}
          href={block.buttonLink || '#'}
        >
          {block.buttonLabel}
        </a>
      )}
    </section>
  )
}
