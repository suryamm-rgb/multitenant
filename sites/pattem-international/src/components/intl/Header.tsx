'use client'

import { useEffect, useState } from 'react'

import { Wordmark } from './Wordmark'

const links = [
  ['About', '#about'],
  ['Land, Air & Sea', '#capabilities'],
  ['Trade Support', '#trade-support'],
  ['Who We Serve', '#who-we-serve'],
]

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.55)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const light = solid || open
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        light
          ? 'bg-cool/95 text-navy shadow-[0_1px_0_var(--color-line)] backdrop-blur'
          : 'text-white'
      }`}
    >
      <div className="wrap flex min-h-[76px] items-center justify-between gap-6">
        <a href="/#top" aria-label="Pattem International, back to top" className="flex min-w-0 items-center gap-3 no-underline">
          <Wordmark className="h-auto w-[118px] flex-none" />
          <span className="hidden border-l border-current pl-3 text-[0.8125rem] leading-tight font-medium tracking-[0.14em] whitespace-nowrap uppercase opacity-90 min-[360px]:block">
            International
          </span>
        </a>

        <button
          type="button"
          className="p-2 lg:hidden"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>

        <nav
          id="nav"
          aria-label="Main"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 bg-cool p-4 text-navy shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:bg-transparent lg:p-0 lg:text-inherit lg:shadow-none`}
        >
          {links.map(([label, href]) => (
            <a key={href} href={`/${href}`} onClick={() => setOpen(false)} className="px-2 py-2 text-[0.9375rem] font-semibold no-underline opacity-90 hover:opacity-100">
              {label}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="rounded-full bg-blue px-5 py-2.5 text-[0.9375rem] font-semibold text-white no-underline hover:bg-navy-2"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
