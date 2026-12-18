import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import { getPage } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const page = await getPage('home')
  const title = page?.title ?? 'Pattem Media'
  const tagline = "Stories that move the world."

  return (
    <>
    <section className="flex min-h-screen flex-col justify-between py-10">
      <p className="rise px-8 text-sm uppercase tracking-[.3em]" style={{color:'var(--accent)'}}>● Live</p>
      <div className="px-8">
        <h1 className="rise text-7xl font-black leading-none md:text-9xl">{title}</h1>
        <p className="rise mt-6 max-w-xl text-xl opacity-80" style={{animationDelay:'.2s'}}>{tagline}</p>
      </div>
      <div className="overflow-hidden border-y border-white/20 py-4 text-3xl font-bold">
        <div className="marquee">{Array.from({length:8}).map((_,i)=><span key={i} className="mx-8">NEWS · FILM · MUSIC · PODCASTS ·</span>)}</div>
      </div>
    </section>
    <RenderBlocks blocks={page?.layout} />
    <RefreshOnSave />
    </>
  )
}
