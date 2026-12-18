import { IBM_Plex_Sans, Manrope } from 'next/font/google'
import type { ReactNode } from 'react'

import { Footer } from '@/components/intl/Footer'
import { Header } from '@/components/intl/Header'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-manrope', display: 'swap' })
const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex', display: 'swap' })

export const metadata = {
  title: 'International Logistics | Land, Air & Sea | Pattem International',
  description:
    'Land transport, air cargo and sea freight with Pattem International. Logistics support for Indian exporters and overseas buyers moving goods from India.',
  robots: { index: false, follow: false },
}

export const viewport = { themeColor: '#071026' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${plex.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
