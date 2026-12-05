import type { AboutIntro, AboutValue, Milestone, Speciality, Stat } from '@/types/content'
import type { ContactLinks, ContactSettings, HoursSettings, PageHeroContent } from '@/types/settings'

export type SpecialitiesPageProps = { specialities: Speciality[]; whatsapp: string; hero: PageHeroContent }

export type AboutPageProps = {
  intro: AboutIntro
  stats: Stat[]
  values: AboutValue[]
  milestones: Milestone[]
}

export type ContactPageProps = {
  contact: ContactSettings
  hours: HoursSettings
  links: ContactLinks
  hero: PageHeroContent
}

export type NotFoundPageProps = { links: ContactLinks; emergencyPhone: string }
