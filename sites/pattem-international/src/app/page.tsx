import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import { getPage } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const page = await getPage('home')

  return (
    <>
      <RenderBlocks blocks={page?.layout} />
      {!page?.layout?.length && (
        <section className="grid min-h-screen place-items-center bg-navy-3 px-6 text-center text-white">
          <div>
            <h1 className="text-4xl font-bold">Pattem International</h1>
            <p className="mt-3 text-muted-dark">No content yet. Add blocks to the home page in the CMS admin.</p>
          </div>
        </section>
      )}
      <RefreshOnSave />
    </>
  )
}
