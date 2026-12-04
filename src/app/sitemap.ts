import type { MetadataRoute } from 'next'
import { features } from '@/config/features'
import { SITE_URL } from '@/constants/seo'
import { AppRoute } from '@/enums/routes'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Object.values(AppRoute).filter((route) => features.showDoctors || route !== AppRoute.Doctors)
  return routes.map((route) => ({ url: new URL(route, SITE_URL).toString() }))
}
