import { createProductsCollection } from '@payloadcms/plugin-ecommerce'
import type { CollectionConfig } from 'payload'

import { adminOrPublishedStatus, isAdmin } from '../../ecommerce/access'
import { currenciesConfig } from '../../ecommerce/currencies'

const defaultCollection = createProductsCollection({
  access: { adminOrPublishedStatus, isAdmin },
  currenciesConfig,
  enableVariants: true,
  variantsSlug: 'variants',
  variantTypesSlug: 'variantTypes',
})

export const Products: CollectionConfig = {
  ...defaultCollection,
  admin: {
    ...defaultCollection.admin,
    useAsTitle: 'title',
    defaultColumns: ['title', 'prices', 'variants', '_status'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'title' },
    { name: 'description', type: 'textarea' },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true },
    // Keep the plugin's inventory, variants and prices fields intact.
    ...defaultCollection.fields,
  ],
}
