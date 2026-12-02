import { createVariantsCollection } from '@payloadcms/plugin-ecommerce'
import type { CollectionConfig } from 'payload'

import { adminOrPublishedStatus, isAdmin } from '../../ecommerce/access'
import { currenciesConfig } from '../../ecommerce/currencies'

export const Variants: CollectionConfig = createVariantsCollection({
  access: { adminOrPublishedStatus, isAdmin },
  currenciesConfig,
  productsSlug: 'products',
  variantOptionsSlug: 'variantOptions',
  variantTypesSlug: 'variantTypes',
})
