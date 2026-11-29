import { withPayload } from '@payloadcms/tanstack-start'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import stylex from '@stylexjs/unplugin'
import viteReact from '@vitejs/plugin-react'
import rsc from '@vitejs/plugin-rsc'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(
  withPayload(
    ({ pluginOptions }) => ({
      plugins: [
        stylex.vite({
          useCSSLayers: false,
          aliases: { '@/*': [path.resolve(__dirname, 'src/*')] },
          unstable_moduleResolution: { type: 'commonJS' },
          devPersistToDisk: true,
          cssInjectionTarget: (fileName) => /sr12-[^/]+\.css$/.test(fileName),
        }),
        rsc(pluginOptions.rsc),
        tanstackStart({
          ...pluginOptions.tanstackStart,
          // Needed when Vite runs in middlewareMode inside our Elysia dev server:
          // otherwise TanStack skips installing its SSR request middleware.
          vite: { ...pluginOptions.tanstackStart.vite, installDevServerMiddleware: true },
        }),
        viteReact(pluginOptions.react),
      ],
      envPrefix: ['VITE_', 'SR12_SITE_URL'],
      resolve: {
        alias: {
          '@/': `${path.resolve(__dirname, 'src')}/`,
        },
      },
      server: {
        port: 3000,
        warmup: {
          clientFiles: [
            './src/app/__root.tsx',
            './src/app/_payload.tsx',
            './src/app/_payload/admin.index.tsx',
            './src/app/_payload/admin.$.tsx',
          ],
        },
      },
    }),
    { payloadConfigPath: path.resolve(__dirname, 'src', 'payload.config.ts') },
  ),
)
