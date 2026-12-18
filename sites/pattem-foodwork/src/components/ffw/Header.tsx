'use client'

import { useEffect, useState } from 'react'

const links = [
  ['Meet Foodworks', '/#meet'],
  ['Processing', '/#processing'],
  ['Our foods', '/#foods'],
  ['Blog', '/blog'],
]

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 h-[72px] bg-paper/95 backdrop-blur transition-shadow ${solid ? 'shadow-[0_1px_0_var(--color-line)]' : ''}`}>
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="/#top" aria-label="Pattem Foodworks, back to top" className="font-serif text-xl font-semibold no-underline">
          Pattem Foodworks
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
          className="min-h-11 rounded-full border-[1.5px] border-ink px-4 text-sm font-semibold md:hidden"
        >
          Menu
        </button>
        <nav aria-label="Primary">
          <ul
            id="menu"
            className={`items-center gap-8 text-sm font-semibold max-md:fixed max-md:inset-x-0 max-md:top-[72px] max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:bg-paper max-md:px-6 max-md:pb-8 max-md:shadow-xl md:flex ${open ? 'max-md:flex' : 'max-md:hidden'}`}
          >
            {links.map(([label, href]) => (
              <li key={href} className="max-md:border-b max-md:border-line">
                <a href={href} onClick={() => setOpen(false)} className="block py-3 no-underline hover:underline md:py-2">
                  {label}
                </a>
              </li>
            ))}
            <li className="max-md:pt-6">
              <a href="/#partner" onClick={() => setOpen(false)} className="btn !min-h-11 !px-5 !py-2.5 text-sm">
                Partner with us
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
