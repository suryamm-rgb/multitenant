import { Public_Sans, Source_Serif_4 } from 'next/font/google'
import type { ReactNode } from 'react'

import { Footer } from '@/components/ffw/Footer'
import { Header } from '@/components/ffw/Header'
import { Reveal } from '@/components/ffw/Reveal'
import './globals.css'

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['400', '600', '700'], style: ['normal', 'italic'], variable: '--font-source-serif', display: 'swap' })
const sans = Public_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-public-sans', display: 'swap' })

export const metadata = {
  title: 'Pattem Foodworks | Food Processing & Packaged Foods',
  description: 'Meet Pattem Foodworks, a Pattem Group food-processing venture for staples and masalas. Explore our approach and retail or distribution partnerships.',
  robots: { index: false, follow: false },
}

export const viewport = { themeColor: '#F5F1E8' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  )
}
