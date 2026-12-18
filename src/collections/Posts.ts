import type { CollectionConfig } from 'payload'

import { uniqueSlugPerTenant } from '../fields/uniqueSlug'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'publishedAt'] },
  access: { read: () => true },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      index: true,
      admin: { description: 'Opens at /blog/<slug>' },
      validate: uniqueSlugPerTenant('posts'),
    },
    { name: 'excerpt', type: 'textarea', admin: { description: 'Short summary shown on the blog list' } },
    { name: 'author', type: 'text' },
    {
      name: 'publishedAt',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      admin: { date: { pickerAppearance: 'dayOnly' } },
    },
    { name: 'body', type: 'textarea', required: true, admin: { description: 'Blank line = new paragraph' } },
    // The `tenant` field is added automatically by the multi-tenant plugin.
  ],
}
