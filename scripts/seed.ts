// Local-dev seed: creates a super admin (idempotent). Run: pnpm seed
// Local development credentials only. Change them before deploying anywhere.
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../src/payload.config'

const SUPER_ADMIN_EMAIL = 'admin@example.com'
const SUPER_ADMIN_PASSWORD = 'Admin@12345'

if (process.env.NODE_ENV === 'production') {
  console.error('Refusing to seed with the built-in dev passwords in production.')
  process.exit(1)
}

const payload = await getPayload({ config })

const existing = await payload.find({
  collection: 'users',
  where: { email: { equals: SUPER_ADMIN_EMAIL } },
  limit: 1,
})

if (existing.docs.length) {
  await payload.update({
    collection: 'users',
    id: existing.docs[0].id,
    data: { roles: ['super-admin'], password: SUPER_ADMIN_PASSWORD },
  })
  console.log('Super admin updated:', SUPER_ADMIN_EMAIL)
} else {
  await payload.create({
    collection: 'users',
    data: { email: SUPER_ADMIN_EMAIL, password: SUPER_ADMIN_PASSWORD, roles: ['super-admin'] },
  })
  console.log('Super admin created:', SUPER_ADMIN_EMAIL)
}

// ---- Tenants: one site each, with a home page and its own tenant admin user ----
const TENANT_USER_PASSWORD = 'Tenant@12345'
const SITES = [
  { name: 'Pattem Media', slug: 'pattem-media', topic: 'storytelling and media' },
  { name: 'Pattem International', slug: 'pattem-international', topic: 'global trade' },
  { name: 'Pattem Retail', slug: 'pattem-retail', topic: 'retail and shopping' },
  { name: 'Pattem Foodwork', slug: 'pattem-foodwork', topic: 'food and hospitality' },
  { name: 'Pattem Foundation', slug: 'pattem-foundation', topic: 'community impact' },
]

const POST_TITLES = [
  ['Our story so far', 'How we started and where we are heading next.'],
  ['Five lessons from the past year', 'What worked, what did not, and what we will do differently.'],
  ['What is coming next', 'A first look at the projects we are preparing.'],
]

for (const { topic, ...site } of SITES) {
  let tenant = (
    await payload.find({
      collection: 'tenants',
      where: { slug: { equals: site.slug } },
      limit: 1,
    })
  ).docs[0]
  if (!tenant) tenant = await payload.create({ collection: 'tenants', data: site })

  const hasHome = await payload.count({
    collection: 'pages',
    where: { and: [{ 'tenant.id': { equals: tenant.id } }, { slug: { equals: 'home' } }] },
  })
  if (!hasHome.totalDocs) {
    await payload.create({
      collection: 'pages',
      data: {
        title: site.name,
        slug: 'home',
        tenant: tenant.id,
        layout: [
          { blockType: 'hero', heading: `Welcome to ${site.name}`, subheading: 'Edit this block in the admin and watch it update live.', buttonLabel: 'Get started', buttonLink: '#features' },
          { blockType: 'features', heading: 'What we do', items: [
            { title: 'Quality', description: 'Built with care.' },
            { title: 'Reach', description: 'Serving people everywhere.' },
            { title: 'Trust', description: 'Years of experience.' },
          ] },
          { blockType: 'content', heading: 'About us', body: `${site.name} is part of the Pattem group.\n\nThis text lives in a Content block.` },
          { blockType: 'cta', heading: 'Ready to talk?', text: 'Get in touch with our team.', buttonLabel: 'Contact us', buttonLink: '#' },
        ],
      },
    })
  }

  const tenantId = tenant.id

  // --- dummy "about" page (stats + testimonials blocks) ---
  const hasAbout = await payload.count({
    collection: 'pages',
    where: { and: [{ tenant: { equals: tenantId } }, { slug: { equals: 'about' } }] },
  })
  if (!hasAbout.totalDocs) {
    await payload.create({
      collection: 'pages',
      data: {
        title: `About ${site.name}`,
        slug: 'about',
        tenant: tenantId,
        layout: [
          { blockType: 'content', heading: 'Who we are', body: `${site.name} focuses on ${topic}.\n\nWe are a team that cares about doing the work well.` },
          { blockType: 'stats', heading: 'In numbers', items: [
            { value: '25+', label: 'Years' },
            { value: '120', label: 'Team members' },
            { value: '40', label: 'Partners' },
            { value: '1M+', label: 'People reached' },
          ] },
          { blockType: 'testimonials', heading: 'What people say', items: [
            { quote: 'Reliable, thoughtful and always on time.', author: 'A. Sharma', role: 'Partner' },
            { quote: 'They understand our needs better than anyone.', author: 'R. Iyer', role: 'Customer' },
          ] },
          { blockType: 'cta', heading: 'Work with us', text: 'We would love to hear from you.', buttonLabel: 'Contact', buttonLink: '#' },
        ],
      },
    })
  }

  // --- dummy blog posts ---
  for (const [i, [title, excerpt]] of POST_TITLES.entries()) {
    const postSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const hasPost = await payload.count({
      collection: 'posts',
      where: { and: [{ tenant: { equals: tenantId } }, { slug: { equals: postSlug } }] },
    })
    if (hasPost.totalDocs) continue
    await payload.create({
      collection: 'posts',
      data: {
        title,
        slug: postSlug,
        excerpt: `${excerpt} (${site.name})`,
        author: `${site.name} Team`,
        publishedAt: new Date(Date.now() - i * 7 * 86400000).toISOString(),
        body: `This is a sample post for ${site.name}, about ${topic}.\n\nEdit or delete it in the admin under Posts. Each paragraph is separated by a blank line.\n\nThe post appears on the blog page of this website only.`,
        tenant: tenantId,
      },
    })
  }

  const email = `admin@${site.slug}.com`
  const user = (
    await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
  ).docs[0]
  if (!user) {
    await payload.create({
      collection: 'users',
      data: {
        email,
        password: TENANT_USER_PASSWORD,
        roles: ['user'],
        tenants: [{ tenant: tenant.id }],
      },
    })
  }
  console.log('Site ready:', site.name, `-> /${site.slug}`, '| user:', email)
}

process.exit(0)
