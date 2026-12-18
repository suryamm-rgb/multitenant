import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'

export default async function HomePage() {
  const payload = await getPayload({ config: await config })
  const { docs: tenants } = await payload.find({ collection: 'tenants', pagination: false })

  return (
    <div className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Multi-tenant app</h1>
      <p className="mt-2 text-gray-600">
        Manage tenants in the{' '}
        <Link className="underline" href="/admin">
          admin panel
        </Link>
        .
      </p>
      <ul className="mt-6 space-y-2">
        {tenants.map((t) => (
          <li key={t.id}>
            <Link className="text-blue-600 underline" href={`/${t.slug}`}>
              {t.name}
            </Link>
          </li>
        ))}
        {tenants.length === 0 && <li className="text-gray-500">No tenants yet.</li>}
      </ul>
    </div>
  )
}
