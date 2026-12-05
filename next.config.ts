import type { NextConfig } from 'next'
// Validates every server env var at startup — `next dev` / `next build` stop with a clear message if one is missing
import { env } from './src/env'
import { securityHeaders } from './src/lib/security-headers'
import { ADMIN_TAB_CACHE_SECONDS } from './src/constants/security'
import { LEGACY_ADMIN_REDIRECTS } from './src/constants/admin/editor-routes'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return securityHeaders({
      mediaBaseUrl: env.MEDIA_PUBLIC_BASE_URL,
      storageEndpoint: env.S3_ENDPOINT,
      isDev: process.env.NODE_ENV === 'development',
    })
  },
  // The page / section screens were replaced by the visual editor (stage 8): old links open the same part there.
  // Temporary, so browsers don't cache them for good
  async redirects() {
    return LEGACY_ADMIN_REDIRECTS.map((redirect) => ({ ...redirect, permanent: false }))
  },
  // `'use cache'` + cacheTag: public pages are prerendered and refreshed per content tag (D-001)
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Admin tabs: a screen opened in the last 30 s is shown again instantly from the browser's router cache. Every
    // save calls refresh(), which clears that cache, so an edit is never hidden behind a cached screen.
    staleTimes: { dynamic: ADMIN_TAB_CACHE_SECONDS },
    // Two root layouts (public site + admin) have no shared layout to build a 404 from — app/global-not-found.tsx
    globalNotFound: true,
    // forbidden() renders app/admin/(panel)/forbidden.tsx with a 403 when a user lacks a permission (stage 4)
    authInterrupts: true,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

export default nextConfig
