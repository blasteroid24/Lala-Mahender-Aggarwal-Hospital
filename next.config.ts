import type { NextConfig } from 'next'
// Validates every server env var at startup — `next dev` / `next build` stop with a clear message if one is missing
import { env } from './src/env'
import { securityHeaders } from './src/lib/security-headers'
import { ADMIN_TAB_CACHE_SECONDS } from './src/constants/security'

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
