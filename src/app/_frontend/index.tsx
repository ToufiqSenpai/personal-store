import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHost } from '@tanstack/react-start/server'

import { SR12Page, sr12Head } from './sr12'

// The SR12 marketing page owns the domain root on its own hostname; every
// other hostname (the store app, localhost, previews) gets the template home.
const getRootPage = createServerFn({ method: 'GET' }).handler(async () => {
  const host = getRequestHost({ xForwardedHost: true })
  const sr12SiteUrl = process.env.SR12_SITE_URL || 'https://sr12.mhmtaufiq.my.id'

  let sr12Host: string | null = null
  try {
    sr12Host = new URL(sr12SiteUrl).host
  } catch {
    sr12Host = null
  }

  return { isSr12: sr12Host !== null && host === sr12Host }
})

export const Route = createFileRoute('/_frontend/')({
  loader: () => getRootPage(),
  component: RootPage,
  head: ({ loaderData }) =>
    loaderData?.isSr12
      ? sr12Head()
      : { meta: [{ title: 'Payload TanStack Blank Template' }] },
})

function RootPage() {
  const { isSr12 } = Route.useLoaderData()

  return isSr12 ? <SR12Page /> : <HomePage />
}

function HomePage() {
  return (
    <div className="home" data-test="payload-ui-barrel-sentinel">
      <div className="content">
        <picture>
          <source srcSet="https://raw.githubusercontent.com/payloadcms/payload/main/packages/ui/src/assets/payload-favicon.svg" />
          <img
            alt="Payload Logo"
            height={65}
            src="https://raw.githubusercontent.com/payloadcms/payload/main/packages/ui/src/assets/payload-favicon.svg"
            width={65}
          />
        </picture>
        <h1>Welcome to your new project.</h1>
        <a href="/sr12">Lihat produk SR12</a>
        <div className="links">
          <a className="admin" href="/admin" rel="noopener noreferrer" target="_blank">
            Go to admin panel
          </a>
          <a
            className="docs"
            href="https://payloadcms.com/docs"
            rel="noopener noreferrer"
            target="_blank"
          >
            Documentation
          </a>
        </div>
      </div>
      <div className="footer">
        <p>Update this page by editing</p>
        <code className="codeLink">src/app/_frontend/index.tsx</code>
      </div>
    </div>
  )
}
