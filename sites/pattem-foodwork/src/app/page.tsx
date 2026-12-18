import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import { getPage } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const page = await getPage('home')
  return (
    <>
      {page?.layout?.length ? (
        <RenderBlocks blocks={page.layout} />
      ) : (
        <section className="sec grid min-h-svh place-items-center text-center">
          <div>
            <h1 className="text-5xl">{page?.title ?? 'Pattem Foodworks'}</h1>
            <p className="mt-4 text-muted">Add blocks to this page in the CMS admin.</p>
          </div>
        </section>
      )}
      <RefreshOnSave />
    </>
  )
}
