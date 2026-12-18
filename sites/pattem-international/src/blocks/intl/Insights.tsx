import Link from 'next/link'

import type { IntlInsightsBlock } from '@/lib/cms'
import { formatDate, getPosts } from '@/lib/cms'

export async function IntlInsights({ block }: { block: IntlInsightsBlock }) {
  const posts = (await getPosts()).slice(0, block.postCount ?? 4)
  const [featured, ...rest] = posts
  return (
    <section id="blog" aria-labelledby="blog-title" className="sec bg-cool">
      <div className="wrap">
        <div className="mb-12">
          {block.eyebrow && <p className="eyebrow rv">{block.eyebrow}</p>}
          <h2 id="blog-title" className="h2 rv max-w-4xl">{block.heading}</h2>
        </div>
        {!featured ? (
          <p className="text-muted">No posts yet. Add some under Posts in the admin.</p>
        ) : (
          <div className="rv grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <Link href={`/blog/${featured.slug}`} className="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-blue p-8 text-white no-underline">
              <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur"><i className="h-1.5 w-1.5 rounded-full bg-blue-soft" />Featured</span>
              <h3 className="font-head text-2xl leading-tight font-bold md:text-3xl">{featured.title}</h3>
              <p className="mt-4 text-sm text-white/80">{featured.author ?? 'Pattem International'} · {formatDate(featured.publishedAt)}</p>
            </Link>
            <div>
              <h3 className="mb-4 font-head text-lg font-bold">Latest articles</h3>
              <ul className="divide-y divide-line border-y border-line">
                {rest.map((p) => (
                  <li key={p.id}>
                    <Link href={`/blog/${p.slug}`} className="block py-5 no-underline transition-colors hover:text-blue">
                      <h4 className="font-head text-lg leading-snug font-bold">{p.title}</h4>
                      <p className="mt-1 text-sm text-muted">{p.author ?? 'Pattem International'} · {formatDate(p.publishedAt)}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="mt-6 inline-block border-b-2 border-blue pb-1 font-semibold text-navy no-underline hover:text-blue">All articles</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
