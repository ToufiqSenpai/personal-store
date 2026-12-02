import { createVariantTypesCollection } from '@payloadcms/plugin-ecommerce'
import type { CollectionConfig } from 'payload'

import { isAdmin, publicAccess } from '../../ecommerce/access'

export const VariantTypes: CollectionConfig = createVariantTypesCollection({
  access: { isAdmin, publicAccess },
  variantOptionsSlug: 'variantOptions',
})
