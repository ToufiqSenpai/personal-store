/**
 * Keep the Payload admin off the public Cloudflare tunnel.
 *
 * The tunnel publishes the whole app, but the admin is meant to be reached only
 * over Tailscale (host port 8080) or localhost. cloudflared adds CF-Connecting-IP
 * and CF-Ray to every proxied request, which lets us tell public traffic apart
 * from direct local/Tailscale traffic. Matching the public hostname as well
 * keeps the guard working if those headers are ever stripped.
 */

export type AdminGuardInput = {
  pathname: string
  /** True when the request carries Cloudflare's tunnel headers. */
  hasCloudflareHeaders: boolean
  /** Value of the request's Host header, when present. */
  host: string | null
  /** Public hostname from SR12_SITE_URL, or null when it is not configured. */
  publicHost: string | null
}

export function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/')
}

export function shouldBlockAdmin({
  pathname,
  hasCloudflareHeaders,
  host,
  publicHost,
}: AdminGuardInput): boolean {
  if (!isAdminPath(pathname)) return false

  return hasCloudflareHeaders || (publicHost !== null && host === publicHost)
}

/** Hostname of SR12_SITE_URL, or null when unset or invalid. */
export function getPublicHost(siteUrl: string | undefined): string | null {
  if (!siteUrl) return null

  try {
    return new URL(siteUrl).host
  } catch {
    return null
  }
}
