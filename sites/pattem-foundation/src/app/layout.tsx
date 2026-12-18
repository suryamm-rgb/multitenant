import type { ReactNode } from 'react'
import Link from 'next/link'
import './globals.css'

export const metadata = { title: 'Pattem Foundation', description: "Growing communities, together." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 backdrop-blur" style={{ background: 'color-mix(in srgb, var(--bg) 80%, transparent)' }}>
          <Link href="/" className="text-lg font-black">Pattem Foundation</Link>
          <div className="flex gap-6 text-sm font-semibold">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}
