import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'

import { isSuperAdmin } from './access/isSuperAdmin'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Tenants } from './collections/Tenants'

import { Users } from './collections/Users'
import { Media } from './collections/Media'

// Where each tenant's website runs (override with an env var per site in production).
const SITE_URLS: Record<string, string> = {
  'pattem-media': process.env.SITE_URL_PATTEM_MEDIA || 'http://localhost:4101',
  'pattem-international': process.env.SITE_URL_PATTEM_INTERNATIONAL || 'http://localhost:4102',
  'pattem-retail': process.env.SITE_URL_PATTEM_RETAIL || 'http://localhost:4103',
  'pattem-foodwork': process.env.SITE_URL_PATTEM_FOODWORK || 'http://localhost:4104',
  'pattem-foundation': process.env.SITE_URL_PATTEM_FOUNDATION || 'http://localhost:4105',
}

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    livePreview: {
      collections: ['pages', 'posts'],
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
      // Opens the tenant's own website (separate app in /sites) inside the preview pane.
      url: async ({ collectionConfig, data, payload }) => {
        const tenantId = typeof data?.tenant === 'object' ? data.tenant?.id : data?.tenant
        if (!tenantId) return ''
        const tenant = await payload.findByID({ collection: 'tenants', id: tenantId, depth: 0 })
        const base = SITE_URLS[tenant.slug]
        if (!base) return ''
        // posts -> /blog/<slug>; pages -> / (home) or /<slug>
        if (collectionConfig?.slug === 'posts') return data?.slug ? `${base}/blog/${data.slug}` : `${base}/blog`
        return !data?.slug || data.slug === 'home' ? base : `${base}/${data.slug}`
      },
    },
  },
  collections: [Users, Tenants, Pages, Posts, Media],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  plugins: [
    multiTenantPlugin({
      collections: {
        pages: {},
        posts: {},
        media: {},
      },
      userHasAccessToAllTenants: (user) => isSuperAdmin(user),
    }),
  ],
})
