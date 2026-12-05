import type { ReactNode } from 'react'
import type { AdminModule, RolePreset } from '@/enums/admin'
import type { ActivityEntry } from '@/types/admin/activity'
import type { IconComponent } from '@/types/icons'

/** What the website shows right now, counted from the content tables. */
export type ContentSummary = {
  liveItems: number
  heroSlides: number
  specialities: number
  testimonials: number
  faqs: number
  images: number
  imagesWithAlt: number
  isBookingOn: boolean
  isDoctorsOn: boolean
}

export type TeamRoleCount = { role: RolePreset; count: number }

/** Super admins' card: who can sign in. */
export type TeamSummary = { active: number; pending: number; byRole: TeamRoleCount[] }

/** Everyone else's card: what they may change. */
export type AccessSummary = { role: RolePreset; editable: AdminModule[] }

export type OverviewScreenProps = {
  siteName: string
  summary: ContentSummary
  /** null when the user can't see the activity log — the card is then hidden. */
  recentActivity: ActivityEntry[] | null
  /** Set for super admins (the "Your team" card); otherwise `access` fills that slot. */
  team: TeamSummary | null
  access: AccessSummary
}

export type OverviewHeroProps = { siteName: string; summary: ContentSummary; canInvite: boolean }

export type HeroStat = { label: string; value: number; hint: string; icon: IconComponent }

export type HeroStatTileProps = HeroStat

export type RecentActivityProps = { entries: ActivityEntry[]; canViewAll: boolean }

export type AccentCardProps = { title: string; href?: string; linkLabel?: string; children: ReactNode }

export type TeamCardProps = { team: TeamSummary }

export type AccessCardProps = { access: AccessSummary }

export type BigFigureProps = { value: number; line1: string; line2: string }
