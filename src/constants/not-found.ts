import { HeartPulse, Info, MapPin, Stethoscope } from 'lucide-react'
import { AppRoute, HomeSection } from '@/enums/routes'
import { homeSectionHref } from '@/constants/site'
import type { NotFoundLink } from '@/types/not-found'

export const NOT_FOUND_CODE = '404'

export const NOT_FOUND_COPY = {
  eyebrow: 'Page not found',
  title: 'We couldn’t find that page',
  description:
    'The link may be broken or the page may have moved. Here are a few places that might help — or call our front desk and we’ll point you the right way.',
  homeCta: 'Back to home',
  callCta: 'Call front desk',
  linksHeading: 'Popular pages',
  emergencyLead: 'Medical emergency?',
  emergencyCta: 'Call',
} as const

export const NOT_FOUND_LINKS: readonly NotFoundLink[] = [
  {
    label: 'Centres of Excellence',
    description: 'Find the right speciality for your care.',
    href: homeSectionHref(HomeSection.Centres),
    icon: HeartPulse,
  },
  {
    label: 'All specialities',
    description: 'Departments, treatments and facilities.',
    href: AppRoute.Specialities,
    icon: Stethoscope,
  },
  {
    label: 'About the hospital',
    description: 'Our story, values and milestones.',
    href: AppRoute.About,
    icon: Info,
  },
  {
    label: 'Contact & directions',
    description: 'Phone, WhatsApp, hours and location.',
    href: AppRoute.Contact,
    icon: MapPin,
  },
]
