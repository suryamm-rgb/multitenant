import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import config from '@/payload.config'

export default async function TenantHome({
  params,
}: {
  params: Promise<{ tenantSlug: string }>
}) {
  const { tenantSlug } = await params
  const payload = await getPayload({ config: await config })

  const { docs: tenants } = await payload.find({
    collection: 'tenants',
    where: { slug: { equals: tenantSlug } },
    limit: 1,
  })
  const tenant = tenants[0]
  if (!tenant) notFound()

  const { docs: pages } = await payload.find({
    collection: 'pages',
    where: { and: [{ 'tenant.slug': { equals: tenantSlug } }, { slug: { equals: 'home' } }] },
    limit: 1,
  })

  return (
    <div className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">{pages[0]?.title ?? tenant.name}</h1>
      <p className="mt-2 text-gray-600">Tenant: {tenant.slug}</p>
    </div>
  )
}
