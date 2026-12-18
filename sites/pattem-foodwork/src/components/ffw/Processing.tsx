'use client'

import { useEffect, useRef, useState } from 'react'

type Step = { n: string; title: string; what?: string | null; why?: string | null; src: string | null; alt: string }

/** Steps scroll on the left; the active step's illustration stays pinned on the right. */
export function Processing({ steps, note }: { steps: Step[]; note?: string | null }) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        }),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [steps.length])

  const cur = steps[active]
  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <ol>
          {steps.map((s, i) => (
            <li
              key={i}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el
              }}
              className={`pr-step flex min-h-[70svh] flex-col justify-center py-10 ${i === active ? 'active' : ''}`}
            >
              <p className="font-semibold tracking-widest text-brand">{s.n}</p>
              <h3 className="mt-2 text-3xl">{s.title}</h3>
              {s.what && <p className="mt-5 text-muted"><span className="mb-0.5 block text-xs font-semibold tracking-widest text-brand uppercase">What happens</span>{s.what}</p>}
              {s.why && <p className="mt-4 text-muted"><span className="mb-0.5 block text-xs font-semibold tracking-widest text-brand uppercase">Why it matters</span>{s.why}</p>}
              <div className="ph relative mt-6 aspect-[4/3] overflow-hidden rounded-xl border border-line lg:hidden">
                {s.src && /* eslint-disable-next-line @next/next/no-img-element */ <img src={s.src} alt={s.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-[calc(72px+4vh)]">
          <div className="ph relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-[0_40px_70px_-38px_rgb(60_35_25/.5)]">
            {cur?.src && /* eslint-disable-next-line @next/next/no-img-element */ <img key={cur.src} src={cur.src} alt={cur.alt} className="reveal absolute inset-0 h-full w-full object-cover" />}
            <span className="absolute top-4 left-4 rounded-full bg-brand px-3.5 py-1 text-xs font-semibold text-white">
              {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
            </span>
          </div>
          {note && <p className="mt-4 text-center text-xs text-muted">{note}</p>}
        </div>
      </div>
    </div>
  )
}
