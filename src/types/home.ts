import type { Facility, Faq, QualityPoint, QuickLink, Speciality, Stat, Testimonial } from '@/types/content'
import type { ContactLinks, HomeHeadings, SectionHeadingContent, SiteSettings } from '@/types/settings'

export type HelpCardProps = {
  specialities: Speciality[]
  quickLinks: QuickLink[]
  links: ContactLinks
  phone: string
}

export type CentresProps = {
  specialities: Speciality[]
  links: ContactLinks
  phone: string
  heading: SectionHeadingContent
}

export type StatsProps = { stats: Stat[]; shortName: string }

export type FacilitiesProps = { facilities: Facility[]; heading: SectionHeadingContent }

export type QualityProps = { points: QualityPoint[]; heading: HomeHeadings['quality'] }

export type TestimonialsProps = { testimonials: Testimonial[]; heading: SectionHeadingContent }

export type FaqProps = { faqs: Faq[]; links: ContactLinks; phone: string; heading: SectionHeadingContent }

export type ContactBandProps = { settings: SiteSettings; links: ContactLinks }
