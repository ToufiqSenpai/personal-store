import { createFileRoute } from '@tanstack/react-router'

import { SR12Page, sr12Head } from './sr12'

// The domain root serves the SR12 landing page. Cloudflare rewrites `/` to
// `/sr12` at the edge for SSR, but the browser URL stays `/` — so the client
// route must render the same page after hydration.
export const Route = createFileRoute('/_frontend/')({
  component: SR12Page,
  head: sr12Head,
})
