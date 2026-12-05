import { BRAND_ASSETS } from '@/constants/brand'

/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL in each environment once the domain is ready. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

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

export const PAGE_META = {
  about: {
    title: 'About us',
  },
  // Descriptions of these pages come from their intros, edited in the admin
  specialities: {
    title: 'Specialities',
  },
  contact: {
    title: 'Contact',
  },
  doctors: {
    title: 'Find a Doctor',
    description: 'Search by name, speciality or condition.',
  },
  notFound: {
    title: 'Page not found',
  },
} as const
