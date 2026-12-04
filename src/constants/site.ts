import { hospital } from '@/data/site'
import { AppRoute, HomeSection } from '@/enums/routes'

/** Link to a homepage section that works from any page, e.g. "/#centres". */
export const homeSectionHref = (section: HomeSection) => `${AppRoute.Home}#${section}`

/** Link to one speciality on the specialities page, e.g. "/specialities#cardiology". */
export const specialityHref = (slug: string) => `${AppRoute.Specialities}#${slug}`

/** Contact actions — the only calls-to-action the site uses while booking is off. */
export const tel = (n: string) => `tel:${n.replace(/\s+/g, '')}`
export const callHref = tel(hospital.phone)
export const emergencyHref = tel(hospital.emergencyPhone)
export const whatsappHref = `https://wa.me/${hospital.whatsapp}`
export const directionsHref = hospital.mapsUrl
export const mailHref = `mailto:${hospital.email}`

export const navItems = [
  { label: 'Centres', href: homeSectionHref(HomeSection.Centres) },
  { label: 'Facilities', href: homeSectionHref(HomeSection.Facilities) },
  { label: 'Patient stories', href: homeSectionHref(HomeSection.Stories) },
  { label: 'Specialities', href: AppRoute.Specialities },
  { label: 'About', href: AppRoute.About },
  { label: 'Contact', href: AppRoute.Contact },
] as const

/** Section rhythm + container used by every block on the site. */
export const container = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8'
export const headingCls = 'font-montserrat font-semibold tracking-tight text-navy-900'

/** Outline "View all"-style button in navy. */
export const outlineBtn =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-navy-700 px-4 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-700 hover:text-white'
/** Solid buttons. Coral-600 keeps white small text at AA (4.8:1). */
export const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors'
export const btnNavy = `${btnBase} bg-navy-700 text-white hover:bg-navy-800`
export const btnCoral = `${btnBase} bg-coral-600 text-white hover:bg-coral-700`
