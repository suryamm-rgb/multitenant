import type { CollectionConfig } from 'payload'

import { isSuperAdmin } from '../access/isSuperAdmin'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email' },
  auth: true,
  access: {
    // Super admins manage everyone; the multi-tenant plugin scopes the rest by tenant.
    create: ({ req }) => isSuperAdmin(req.user),
  },
  fields: [
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['user'],
      required: true,
      options: [
        { label: 'Super Admin', value: 'super-admin' },
        { label: 'User', value: 'user' },
      ],
      access: {
        create: ({ req }) => isSuperAdmin(req.user),
        update: ({ req }) => isSuperAdmin(req.user),
      },
    },
    // The `tenants` array field is added automatically by the multi-tenant plugin.
  ],
}
