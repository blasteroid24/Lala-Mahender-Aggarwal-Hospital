import type { Facility, Faq, QualityPoint, QuickLink, Speciality, Stat, Testimonial } from '@/types/content'
import type { ContactLinks, SiteSettings } from '@/types/settings'

export type HelpCardProps = {
  specialities: Speciality[]
  quickLinks: QuickLink[]
  links: ContactLinks
  phone: string
}

export type CentresProps = { specialities: Speciality[]; links: ContactLinks; phone: string }

export type StatsProps = { stats: Stat[]; shortName: string }

export type FacilitiesProps = { facilities: Facility[] }

export type QualityProps = { points: QualityPoint[] }

export type TestimonialsProps = { testimonials: Testimonial[] }

export type FaqProps = { faqs: Faq[]; links: ContactLinks; phone: string }

export type ContactBandProps = { settings: SiteSettings; links: ContactLinks }
