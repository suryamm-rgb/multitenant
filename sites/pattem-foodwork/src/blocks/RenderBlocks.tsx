import type { Block } from '@/lib/cms'

import { FfwHero } from './ffw/Hero'
import { FfwMeet } from './ffw/Meet'
import { FfwProcessing } from './ffw/Processing'
import { FfwCommitment } from './ffw/Commitment'
import { FfwFoods } from './ffw/Foods'
import { FfwFarmers } from './ffw/Farmers'
import { FfwOrganic } from './ffw/Organic'
import { FfwPartners } from './ffw/Partners'
import { FfwEnquiry } from './ffw/Enquiry'
import { Content } from './Content'
import { CTA } from './CTA'
import { Features } from './Features'
import { Hero } from './Hero'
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
          case 'ffwHero':
            return <FfwHero key={i} block={block} />
          case 'ffwMeet':
            return <FfwMeet key={i} block={block} />
          case 'ffwProcessing':
            return <FfwProcessing key={i} block={block} />
          case 'ffwCommitment':
            return <FfwCommitment key={i} block={block} />
          case 'ffwFoods':
            return <FfwFoods key={i} block={block} />
          case 'ffwFarmers':
            return <FfwFarmers key={i} block={block} />
          case 'ffwOrganic':
            return <FfwOrganic key={i} block={block} />
          case 'ffwPartners':
            return <FfwPartners key={i} block={block} />
          case 'ffwEnquiry':
            return <FfwEnquiry key={i} block={block} />
          default:
            return null
        }
      })}
    </>
  )
}
