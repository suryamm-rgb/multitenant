import type { CollectionConfig } from 'payload'

import { isSuperAdmin } from '../access/isSuperAdmin'

export const Tenants: CollectionConfig = {
  slug: 'tenants',
  access: {
    create: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
    // Public: the websites need the tenant slug to look up their pages.
    read: () => true,
    update: ({ req }) => isSuperAdmin(req.user),
  },
  admin: { useAsTitle: 'name' },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'Used in the URL: /<slug>' },
    },
    {
      name: 'domain',
      type: 'text',
      admin: { description: 'Optional custom domain for this tenant' },
    },
  ],
}
