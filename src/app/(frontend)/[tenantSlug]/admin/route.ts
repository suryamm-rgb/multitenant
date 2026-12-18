import { NextResponse } from 'next/server'
import { getPayload } from 'payload'

import config from '@/payload.config'

// /<tenant-slug>/admin -> selects that tenant, then opens the shared Payload admin.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ tenantSlug: string }> },
) {
  const { tenantSlug } = await params
  const payload = await getPayload({ config: await config })

  const { docs } = await payload.find({
    collection: 'tenants',
    where: { slug: { equals: tenantSlug } },
    limit: 1,
  })
  const tenant = docs[0]
  if (!tenant) return new NextResponse('Tenant not found', { status: 404 })

  const res = NextResponse.redirect(new URL('/admin', request.url))
  res.cookies.set('payload-tenant', String(tenant.id), { path: '/', sameSite: 'lax' })
  return res
}
