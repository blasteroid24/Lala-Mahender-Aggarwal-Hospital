/**
 * Response headers and router settings read by next.config.ts (stage 6). Relative imports only: next.config.ts
 * can't resolve the `@/` alias.
 */

/** Google Maps embed on the Contact page (`maps.google.com/maps?…&output=embed` redirects to www.google.com). */
export const MAP_EMBED_ORIGINS = ['https://maps.google.com', 'https://www.google.com'] as const

/** HSTS: two years, subdomains included — only sent outside development. */
export const HSTS_MAX_AGE_SECONDS = 63_072_000

/** Browser features the site never uses — denied for the page and every frame in it. */
export const DISABLED_BROWSER_FEATURES = [
  'camera',
  'microphone',
  'geolocation',
  'payment',
  'usb',
  'bluetooth',
  'serial',
  'hid',
  'interest-cohort',
  'browsing-topics',
] as const

/** Every route, and the admin panel (kept out of search engines on top of its robots metadata). */
export const ALL_ROUTES_SOURCE = '/:path*'
export const ADMIN_ROUTES_SOURCE = '/admin/:path*'
/** The visual editor's preview of the site with drafts (stage 8) — admin-only, never indexed. */
export const PREVIEW_ROUTES_SOURCE = '/preview/:path*'

/** How long a visited admin screen is reused from the browser's router cache (next.config `staleTimes.dynamic`). */
export const ADMIN_TAB_CACHE_SECONDS = 30
