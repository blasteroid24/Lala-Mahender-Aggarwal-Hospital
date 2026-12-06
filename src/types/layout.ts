import type { ReactNode } from 'react'
import type { Speciality } from '@/types/content'
import type { EditMarks } from '@/types/edit'
import type { ContactLinks, SiteSettings } from '@/types/settings'

export type SiteHeaderProps = { settings: SiteSettings; links: ContactLinks }

export type SiteFooterProps = { settings: SiteSettings; links: ContactLinks; specialities: Speciality[] }

export type SiteLayoutProps = { children: ReactNode }

export type SiteChromeProps = { children: ReactNode }

export type SiteChromeViewProps = {
  settings: SiteSettings
  specialities: Speciality[]
  links: ContactLinks
  marks?: EditMarks
  children: ReactNode
}
