import type { MetadataRoute } from 'next'
import { ROBOTS_DISALLOWED_PATHS, SITE_URL } from '@/constants/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: [...ROBOTS_DISALLOWED_PATHS] },
    sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
  }
}
