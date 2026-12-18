import type { Block } from '@/lib/cms'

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
          default:
            return null
        }
      })}
    </>
  )
}
