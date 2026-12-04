import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/constants/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin' },
    sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
  }
}
