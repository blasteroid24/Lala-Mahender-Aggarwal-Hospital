import type { AboutIntro, AboutValue, Milestone, Speciality, Stat } from '@/types/content'
import type { BrandingSettings, ContactLinks, ContactSettings, HoursSettings } from '@/types/settings'

export type SpecialitiesPageProps = { specialities: Speciality[]; whatsapp: string }

export type AboutPageProps = {
  branding: BrandingSettings
  intro: AboutIntro
  stats: Stat[]
  values: AboutValue[]
  milestones: Milestone[]
}

export type ContactPageProps = { contact: ContactSettings; hours: HoursSettings; links: ContactLinks }

export type NotFoundPageProps = { links: ContactLinks; emergencyPhone: string }
