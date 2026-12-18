import type { CollectionSlug, TextFieldSingleValidation } from 'payload'

/** A tenant can't have two documents in the same collection with the same slug. */
export const uniqueSlugPerTenant = (collection: CollectionSlug): TextFieldSingleValidation =>
  (async (value, { data, req, id }) => {
    if (!value) return 'Slug is required'
    const tenant = (data as { tenant?: string | { id: string } })?.tenant
    const tenantId = typeof tenant === 'object' ? tenant?.id : tenant
    if (!tenantId) return true
    const clash = await req.payload.count({
      collection,
      req,
      overrideAccess: true,
      where: {
        and: [
          { slug: { equals: value } },
          { tenant: { equals: tenantId } },
          ...(id ? [{ id: { not_equals: id } }] : []),
        ],
      },
    })
    return clash.totalDocs === 0 || 'This tenant already has an item with this slug'
  }) as TextFieldSingleValidation
