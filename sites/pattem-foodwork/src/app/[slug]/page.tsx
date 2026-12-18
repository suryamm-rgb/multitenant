import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import { getPage } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function CmsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) notFound()

  return (
    <>
      <header className="reveal mx-auto max-w-4xl px-8 pt-36 pb-4">
        <h1 className="text-5xl font-black md:text-7xl">{page.title}</h1>
      </header>
      <RenderBlocks blocks={page.layout} />
      <RefreshOnSave />
    </>
  )
}
