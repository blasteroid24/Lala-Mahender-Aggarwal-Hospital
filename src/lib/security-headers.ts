/**
 * Response headers for every route (CSP, HSTS, framing, referrer, permissions) — returned from next.config.ts
 * `headers()`. Relative imports only: next.config.ts can't resolve the `@/` alias.
 *
 * The CSP is static, not nonce-based: public pages are prerendered (cacheComponents), and a per-request nonce would
 * make every page dynamic. So inline scripts are allowed ('unsafe-inline' — Next's hydration payload is inline);
 * everything else is locked to our own origin plus the media bucket and the map embed (D-049).
 */
import {
  ADMIN_ROUTES_SOURCE,
  PREVIEW_ROUTES_SOURCE,
  ALL_ROUTES_SOURCE,
  DISABLED_BROWSER_FEATURES,
  HSTS_MAX_AGE_SECONDS,
  MAP_EMBED_ORIGINS,
} from '../constants/security'

type SecurityHeaderOptions = {
  /** Public base URL of the media bucket — images are served from it. */
  mediaBaseUrl: string
  /** S3 / R2 endpoint — the browser PUTs uploads straight to it with a presigned URL. */
  storageEndpoint: string
  /** `next dev` needs eval (React's debug stacks) and a websocket for hot reload; production gets neither. */
  isDev: boolean
}

const SELF = "'self'"

function contentSecurityPolicy({ mediaBaseUrl, storageEndpoint, isDev }: SecurityHeaderOptions) {
  const media = new URL(mediaBaseUrl).origin
  const storage = new URL(storageEndpoint).origin
  const directives: Record<string, string[]> = {
    'default-src': [SELF],
    'script-src': [SELF, "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])],
    // Tailwind is a file, but motion and the editors set inline style attributes
    'style-src': [SELF, "'unsafe-inline'"],
    'img-src': [SELF, 'data:', 'blob:', media],
    'font-src': [SELF, 'data:'],
    'connect-src': [SELF, storage, ...(isDev ? ['ws:'] : [])],
    // The admin's live preview frames the site itself; the Contact page frames Google Maps
    'frame-src': [SELF, ...MAP_EMBED_ORIGINS],
    'frame-ancestors': [SELF],
    'object-src': ["'none'"],
    'base-uri': [SELF],
    'form-action': [SELF],
    'manifest-src': [SELF],
    'worker-src': [SELF, 'blob:'],
  }
  const policy = Object.entries(directives).map(([name, sources]) => `${name} ${[...new Set(sources)].join(' ')}`)
  if (!isDev) policy.push('upgrade-insecure-requests')
  return policy.join('; ')
}

const NO_INDEX = { key: 'X-Robots-Tag', value: 'noindex, nofollow' }

export function securityHeaders(options: SecurityHeaderOptions) {
  const headers = [
    { key: 'Content-Security-Policy', value: contentSecurityPolicy(options) },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: DISABLED_BROWSER_FEATURES.map((feature) => `${feature}=()`).join(', ') },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
    ...(options.isDev
      ? []
      : [{ key: 'Strict-Transport-Security', value: `max-age=${HSTS_MAX_AGE_SECONDS}; includeSubDomains; preload` }]),
  ]
  return [
    { source: ALL_ROUTES_SOURCE, headers },
    { source: ADMIN_ROUTES_SOURCE, headers: [NO_INDEX] },
    { source: PREVIEW_ROUTES_SOURCE, headers: [NO_INDEX] },
  ]
}
