import Link from 'next/link'
import { notFound } from 'next/navigation'

import { RefreshOnSave } from '@/components/RefreshOnSave'
import { formatDate, getPost } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  return (
    <article className="mx-auto max-w-3xl px-8 pt-36 pb-20">
      <Link href="/blog" className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>← All posts</Link>
      <h1 className="reveal mt-4 text-4xl font-black md:text-6xl">{post.title}</h1>
      <p className="mt-3 opacity-60">
        {formatDate(post.publishedAt)}
        {post.author && ` · ${post.author}`}
      </p>
      <div className="reveal mt-10 space-y-5 text-lg leading-relaxed opacity-90">
        {post.body.split(/\n{2,}/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <RefreshOnSave />
    </article>
  )
}
