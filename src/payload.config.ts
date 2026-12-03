import { postgresAdapter } from '@payloadcms/db-postgres'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { translations as ecommerceTranslations } from '@payloadcms/plugin-ecommerce/translations/languages/all'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { VariantTypes } from './collections/ecommerce/VariantTypes'
import { VariantOptions } from './collections/ecommerce/VariantOptions'
import { Variants } from './collections/ecommerce/Variants'
import { Products } from './collections/ecommerce/Products'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Object key prefix for media uploads. Public URLs become
// https://cdn.mhmtaufiq.my.id/store/<filename> (R2 custom domains are domain-only,
// so the path is part of the object key).
const R2_MEDIA_PREFIX = 'store'

// R2 is optional locally so builds and tests work without Cloudflare credentials.
const r2Enabled = Boolean(
  process.env.R2_BUCKET &&
  process.env.R2_ACCOUNT_ID &&
  process.env.R2_ACCESS_KEY_ID &&
  process.env.R2_SECRET_ACCESS_KEY &&
  process.env.R2_PUBLIC_URL,
)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Folders, Tags, VariantTypes, VariantOptions, Variants, Products],
  editor: lexicalEditor(),
  i18n: {
    translations: {
      en: {
        'plugin-ecommerce': ecommerceTranslations.en?.translations['plugin-ecommerce'] ?? {},
      },
    },
  },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    // UUIDv7 keeps IDs time-ordered (index-friendly) while staying globally
    // unique, so document IDs don't leak creation order or collide across envs.
    idType: 'uuidv7',
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [
    mcpPlugin({
      oauth: false,
      access: ({ req }) => Boolean(req.user),
      collections: {
        products: {},
        variants: {},
        variantTypes: {},
        variantOptions: {},
      },
    }),
  ],
  storage: [
    s3Storage({
      enabled: r2Enabled,
      bucket: process.env.R2_BUCKET ?? '',
      config: {
        endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
        region: 'auto',
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID ?? '',
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY ?? '',
        },
      },
      collections: {
        media: {
          prefix: R2_MEDIA_PREFIX,
          // The S3 API endpoint is not publicly readable, so use the bucket's
          // public domain for the URLs stored on media documents.
          generateFileURL: ({ filename, prefix }) => {
            const base = (process.env.R2_PUBLIC_URL ?? '').replace(/\/$/, '')
            const key = [R2_MEDIA_PREFIX, prefix, filename].filter(Boolean).join('/')
            return `${base}/${key}`
          },
        },
      },
    }),
  ],
})
