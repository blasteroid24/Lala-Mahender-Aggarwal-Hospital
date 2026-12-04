import { hospital } from '@/data/site'
import { BRAND_ASSETS } from '@/constants/brand'

/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL in each environment once the domain is ready. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const SITE_LOCALE = 'en_IN'
export const SITE_LANGUAGE = 'en'

/** Browser UI colour on mobile (navy-950). */
export const THEME_COLOR = '#0c1530'

export const DEFAULT_TITLE = `${hospital.name} — Multi-speciality Care`
/** Inner pages render as "About us · LMAH Hospital". */
export const TITLE_TEMPLATE = `%s · ${hospital.shortName}`

export const DEFAULT_DESCRIPTION = `${hospital.name}: 30+ years of compassionate, multi-speciality care with 24/7 emergency, expert doctors and advanced diagnostics.`

export const OG_IMAGE = '/img/banner.webp'

export const ICONS = {
  icon: BRAND_ASSETS.favicon,
  apple: BRAND_ASSETS.appleTouchIcon,
} as const

export const PAGE_META = {
  about: {
    title: 'About us',
    description: `${hospital.name} was founded with a single mission: world-class medicine with a human touch that reaches every patient.`,
  },
  specialities: {
    title: 'Specialities',
    description: 'Integrated departments where specialists, nurses and technology work together around you.',
  },
  contact: {
    title: 'Contact',
    description: 'Reach our team any time — for appointments, reports, insurance or just a question.',
  },
  doctors: {
    title: 'Find a Doctor',
    description: 'Search by name, speciality or condition.',
  },
  notFound: {
    title: 'Page not found',
  },
} as const
