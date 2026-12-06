import { BRAND_ASSETS } from '@/constants/brand'
import { AUTH_API_BASE_PATH } from '@/constants/auth'
import { AdminRoute } from '@/enums/admin'
import { AppRoute } from '@/enums/routes'

/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL in each environment once the domain is ready. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

/** The visual editor's signed-in preview of the website (app/(preview)). */
export const PREVIEW_BASE_PATH = '/preview'

export const SITE_LOCALE = 'en_IN'
export const SITE_LANGUAGE = 'en'

/** Browser UI colour on mobile (navy-950). */
export const THEME_COLOR = '#0c1530'

/** Inner pages render as "About us · LMAH Hospital". */
export const titleTemplate = (shortName: string) => `%s · ${shortName}`

/** About page description, which names the hospital. */
export const ICONS = {
  icon: BRAND_ASSETS.favicon,
  apple: BRAND_ASSETS.appleTouchIcon,
} as const

/** Sections crawlers never need: the admin panel, the editor's draft preview and the auth API. */
export const ROBOTS_DISALLOWED_PATHS: readonly string[] = [AdminRoute.Overview, PREVIEW_BASE_PATH, AUTH_API_BASE_PATH]

/** Each page names its own canonical URL (resolved against SITE_URL), so query strings never make duplicates. */
export const PAGE_META = {
  home: {
    alternates: { canonical: AppRoute.Home },
  },
  about: {
    title: 'About us',
    alternates: { canonical: AppRoute.About },
  },
  // Descriptions of these pages come from their intros, edited in the admin
  specialities: {
    title: 'Specialities',
    alternates: { canonical: AppRoute.Specialities },
  },
  contact: {
    title: 'Contact',
    alternates: { canonical: AppRoute.Contact },
  },
  doctors: {
    title: 'Find a Doctor',
    description: 'Search by name, speciality or condition.',
    alternates: { canonical: AppRoute.Doctors },
  },
  notFound: {
    title: 'Page not found',
  },
} as const
