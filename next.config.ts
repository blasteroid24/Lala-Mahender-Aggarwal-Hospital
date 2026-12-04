import type { NextConfig } from 'next'
// Validates every server env var at startup — `next dev` / `next build` stop with a clear message if one is missing
import './src/env'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // `'use cache'` + cacheTag: public pages are prerendered and refreshed per content tag (D-001)
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

export default nextConfig
