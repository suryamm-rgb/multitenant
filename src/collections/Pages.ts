import type { CollectionConfig } from 'payload'

import { pageBlocks } from '../blocks'
import { uniqueSlugPerTenant } from '../fields/uniqueSlug'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'updatedAt'] },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      defaultValue: 'home',
      index: true,
      admin: { description: '"home" is the landing page. Others open at /<slug>, e.g. about' },
      validate: uniqueSlugPerTenant('pages'),
    },
    { name: 'layout', type: 'blocks', blocks: pageBlocks },
    // The `tenant` field is added automatically by the multi-tenant plugin.
  ],
}
