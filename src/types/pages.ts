import type { AboutIntro, AboutValue, Milestone, Speciality, Stat } from '@/types/content'
import type { ContactLinks, ContactSettings, HoursSettings, PageHeroContent } from '@/types/settings'
import type { EditMarks } from '@/types/edit'
import type { loadHomePage } from '@/server/content/source'

/** `marks` makes parts clickable in the visual editor's preview; the website never passes it. */
type Editable = { marks?: EditMarks }

export type HomePageProps = { data: Awaited<ReturnType<typeof loadHomePage>> } & Editable

export type SpecialitiesPageProps = { specialities: Speciality[]; whatsapp: string; hero: PageHeroContent } & Editable

export type AboutPageProps = {
  intro: AboutIntro
  stats: Stat[]
  values: AboutValue[]
  milestones: Milestone[]
} & Editable

export type ContactPageProps = {
  contact: ContactSettings
  hours: HoursSettings
  links: ContactLinks
  hero: PageHeroContent
} & Editable

export type NotFoundPageProps = { links: ContactLinks; emergencyPhone: string }
