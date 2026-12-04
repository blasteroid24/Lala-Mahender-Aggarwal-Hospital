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
export const aboutDescription = (name: string) =>
  `${name} was founded with a single mission: world-class medicine with a human touch that reaches every patient.`

export const ICONS = {
  icon: BRAND_ASSETS.favicon,
  apple: BRAND_ASSETS.appleTouchIcon,
} as const

export const PAGE_META = {
  about: {
    title: 'About us',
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
