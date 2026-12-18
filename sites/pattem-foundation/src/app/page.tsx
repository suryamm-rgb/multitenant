import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import { getPage } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const page = await getPage('home')
  const title = page?.title ?? 'Pattem Foundation'
  const tagline = "Growing communities, together."

  return (
    <>
    <section className="relative grid min-h-screen place-items-center overflow-hidden">
      <div className="ring h-[32rem] w-[32rem]" />
      <div className="ring h-[48rem] w-[48rem]" style={{animationDelay:'-2s'}} />
      <div className="relative text-center">
        <h1 className="text-6xl font-light md:text-8xl" style={{animation:'reveal 2s ease-out both'}}>{title}</h1>
        <p className="mt-6 text-xl opacity-80" style={{animation:'reveal 2.4s ease-out .4s both'}}>{tagline}</p>
      </div>
    </section>
    <RenderBlocks blocks={page?.layout} />
    <RefreshOnSave />
    </>
  )
}
