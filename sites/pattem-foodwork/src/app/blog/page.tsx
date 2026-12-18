import Link from 'next/link'

import { RefreshOnSave } from '@/components/RefreshOnSave'
import { formatDate, getPosts } from '@/lib/cms'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Blog' }

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <section className="mx-auto max-w-4xl px-8 pt-36 pb-20">
      <h1 className="reveal text-5xl font-black md:text-7xl">Blog</h1>
      <div className="mt-12 grid gap-6">
        {posts.map((post, i) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="reveal block rounded-2xl border border-current/15 p-6 transition hover:-translate-y-1"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <p className="text-sm opacity-60">
              {formatDate(post.publishedAt)}
              {post.author && ` · ${post.author}`}
            </p>
            <h2 className="mt-1 text-2xl font-bold">{post.title}</h2>
            {post.excerpt && <p className="mt-2 opacity-75">{post.excerpt}</p>}
            <span className="mt-3 inline-block font-semibold" style={{ color: 'var(--accent)' }}>Read more →</span>
          </Link>
        ))}
        {posts.length === 0 && <p className="opacity-60">No posts yet.</p>}
      </div>
      <RefreshOnSave />
    </section>
  )
}
