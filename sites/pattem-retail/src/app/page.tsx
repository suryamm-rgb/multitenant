import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import { getPage } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const page = await getPage('home')
  const title = page?.title ?? 'Pattem Retail'
  const tagline = "Everything you love, one stop."

  return (
    <>
    <section className="mx-auto max-w-5xl px-8 py-24">
      <span className="badge inline-block rounded-full px-4 py-1 text-sm font-bold text-white" style={{background:'var(--accent)'}}>SALE</span>
      <h1 className="mt-6 text-6xl font-black md:text-8xl">{title}</h1>
      <p className="mt-4 text-xl opacity-70">{tagline}</p>
      <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">
        {['Fashion','Home','Tech','Grocery'].map((c,i)=>(
          <div key={c} className="card grid aspect-square place-items-center rounded-3xl bg-white text-2xl font-bold shadow-lg" style={{animationDelay:`${i*.12}s`}}>{c}</div>
        ))}
      </div>
    </section>
    <RenderBlocks blocks={page?.layout} />
    <RefreshOnSave />
    </>
  )
}
