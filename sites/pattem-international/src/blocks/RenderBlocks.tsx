import type { Block } from '@/lib/cms'

import { Content } from './Content'
import { CTA } from './CTA'
import { Features } from './Features'
import { Hero } from './Hero'
import { IntlAbout } from './intl/About'
import { IntlAudiences } from './intl/Audiences'
import { IntlCapabilities } from './intl/Capabilities'
import { IntlEnquiry } from './intl/Enquiry'
import { IntlExpertise } from './intl/Expertise'
import { IntlFaq } from './intl/Faq'
import { IntlHero } from './intl/Hero'
import { IntlInsights } from './intl/Insights'
import { IntlTradeSupport } from './intl/TradeSupport'
import { Stats } from './Stats'
import { Testimonials } from './Testimonials'

export function RenderBlocks({ blocks }: { blocks?: Block[] | null }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.blockType) {
          case 'hero':
            return <Hero key={i} block={block} />
          case 'content':
            return <Content key={i} block={block} />
          case 'features':
            return <Features key={i} block={block} />
          case 'stats':
            return <Stats key={i} block={block} />
          case 'testimonials':
            return <Testimonials key={i} block={block} />
          case 'cta':
            return <CTA key={i} block={block} />
          case 'intlHero':
            return <IntlHero key={i} block={block} />
          case 'intlAbout':
            return <IntlAbout key={i} block={block} />
          case 'intlCapabilities':
            return <IntlCapabilities key={i} block={block} />
          case 'intlTradeSupport':
            return <IntlTradeSupport key={i} block={block} />
          case 'intlExpertise':
            return <IntlExpertise key={i} block={block} />
          case 'intlAudiences':
            return <IntlAudiences key={i} block={block} />
          case 'intlInsights':
            return <IntlInsights key={i} block={block} />
          case 'intlFaq':
            return <IntlFaq key={i} block={block} />
          case 'intlEnquiry':
            return <IntlEnquiry key={i} block={block} />
          default:
            return null
        }
      })}
    </>
  )
}
