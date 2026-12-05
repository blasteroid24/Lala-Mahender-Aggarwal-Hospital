import type { NextConfig } from 'next'
// Validates every server env var at startup — `next dev` / `next build` stop with a clear message if one is missing
import './src/env'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // `'use cache'` + cacheTag: public pages are prerendered and refreshed per content tag (D-001)
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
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
