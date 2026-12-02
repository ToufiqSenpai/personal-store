import { createVariantOptionsCollection } from '@payloadcms/plugin-ecommerce'
import type { CollectionConfig } from 'payload'

import { isAdmin, publicAccess } from '../../ecommerce/access'

export const VariantOptions: CollectionConfig = createVariantOptionsCollection({
  access: { isAdmin, publicAccess },
  variantTypesSlug: 'variantTypes',
})
