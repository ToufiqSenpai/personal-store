import { describe, expect, it } from 'vitest'

import { getPublicHost, isAdminPath, shouldBlockAdmin } from '../../server/admin-guard'

const publicHost = 'sr12.mhmtaufiq.my.id'

const guard = (overrides: Partial<Parameters<typeof shouldBlockAdmin>[0]>) =>
  shouldBlockAdmin({
    pathname: '/admin',
    hasCloudflareHeaders: false,
    host: '100.64.0.7:8080',
    publicHost,
    ...overrides,
  })

describe('admin guard', () => {
  it('treats /admin and its sub-paths as admin paths', () => {
    expect(isAdminPath('/admin')).toBe(true)
    expect(isAdminPath('/admin/login')).toBe(true)
    expect(isAdminPath('/admin/collections/products')).toBe(true)
  })

  it('does not treat look-alike or public paths as admin paths', () => {
    expect(isAdminPath('/')).toBe(false)
    expect(isAdminPath('/administrator')).toBe(false)
    expect(isAdminPath('/api/users')).toBe(false)
  })

  it('blocks admin requests that arrive through the Cloudflare tunnel', () => {
    expect(guard({ pathname: '/admin', hasCloudflareHeaders: true })).toBe(true)
    expect(guard({ pathname: '/admin/login', hasCloudflareHeaders: true })).toBe(true)
  })

  it('blocks admin requests on the public hostname even without CF headers', () => {
    expect(guard({ pathname: '/admin', host: publicHost, hasCloudflareHeaders: false })).toBe(true)
  })

  it('allows admin over Tailscale/localhost', () => {
    expect(guard({ pathname: '/admin', host: '100.64.0.7:8080' })).toBe(false)
    expect(guard({ pathname: '/admin', host: 'localhost:3000' })).toBe(false)
  })

  it('leaves the public storefront open through the tunnel', () => {
    expect(guard({ pathname: '/', hasCloudflareHeaders: true })).toBe(false)
    expect(guard({ pathname: '/api/users/login', hasCloudflareHeaders: true })).toBe(false)
  })
})

describe('getPublicHost', () => {
  it('returns the hostname of a valid site URL', () => {
    expect(getPublicHost('https://sr12.mhmtaufiq.my.id')).toBe(publicHost)
  })

  it('returns null when missing or invalid', () => {
    expect(getPublicHost(undefined)).toBeNull()
    expect(getPublicHost('not a url')).toBeNull()
  })
})
