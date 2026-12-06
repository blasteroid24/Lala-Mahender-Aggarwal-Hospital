import { describe, expect, it } from 'vitest'
import { securityHeaders } from './security-headers'

const options = {
  mediaBaseUrl: 'https://cdn.example.org/lmah-media',
  storageEndpoint: 'https://account.r2.cloudflarestorage.com',
  isDev: false,
}

function headersFor(isDev: boolean) {
  const [all] = securityHeaders({ ...options, isDev })
  return Object.fromEntries(all.headers.map(({ key, value }) => [key, value]))
}

describe('security headers', () => {
  it('locks the CSP to our origin, the media bucket, storage and the map embed', () => {
    const csp = headersFor(false)['Content-Security-Policy']
    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain('img-src')
    expect(csp).toContain('https://cdn.example.org')
    expect(csp).toContain('connect-src')
    expect(csp).toContain('https://account.r2.cloudflarestorage.com')
    expect(csp).toContain("frame-ancestors 'self'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).not.toContain('unsafe-eval')
  })

  it('sends HSTS in production only, and allows eval + websockets in development only', () => {
    expect(headersFor(false)['Strict-Transport-Security']).toBeDefined()
    expect(headersFor(true)['Strict-Transport-Security']).toBeUndefined()
    expect(headersFor(true)['Content-Security-Policy']).toContain("'unsafe-eval'")
    expect(headersFor(true)['Content-Security-Policy']).toContain('ws:')
  })

  it('denies framing by other sites and unused browser features', () => {
    const headers = headersFor(false)
    expect(headers['X-Frame-Options']).toBe('SAMEORIGIN')
    expect(headers['Permissions-Policy']).toContain('camera=()')
  })

  it('keeps the admin panel out of search engines', () => {
    const [, admin] = securityHeaders(options)
    expect(admin.source).toBe('/admin/:path*')
    expect(admin.headers).toContainEqual({ key: 'X-Robots-Tag', value: 'noindex, nofollow' })
  })
})
