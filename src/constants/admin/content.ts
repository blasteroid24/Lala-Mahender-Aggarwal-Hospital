import { ContentEntity, SettingKey } from '@/enums/content'
import type { ListEntity } from '@/types/admin/content'

/** The homepage slider needs at least one visible slide. */
export const HERO_MIN_ACTIVE_SLIDES = 1

/** Saved versions kept per item or setting (D-008). */
export const VERSION_HISTORY_LIMIT = 10

/** The pre-edit baseline version is dated this much before the edit that creates it. */
export const BASELINE_OFFSET_MS = 1000

/** Postgres error code for a unique-constraint violation (e.g. a speciality slug already in use). */
export const PG_UNIQUE_VIOLATION = '23505'

/** How each list's items are named in messages and the activity log. */
export const LIST_LABELS: Record<ListEntity, { one: string; many: string }> = {
  [ContentEntity.HeroSlide]: { one: 'slide', many: 'slides' },
  [ContentEntity.QuickLink]: { one: 'help-card link', many: 'help-card links' },
  [ContentEntity.Stat]: { one: 'stat', many: 'stats' },
  [ContentEntity.Facility]: { one: 'facility', many: 'facilities' },
  [ContentEntity.QualityPoint]: { one: 'quality point', many: 'quality points' },
  [ContentEntity.Speciality]: { one: 'speciality', many: 'specialities' },
  [ContentEntity.Testimonial]: { one: 'testimonial', many: 'testimonials' },
  [ContentEntity.Faq]: { one: 'FAQ', many: 'FAQs' },
  [ContentEntity.AboutValue]: { one: 'value', many: 'values' },
  [ContentEntity.Milestone]: { one: 'milestone', many: 'milestones' },
}

/** How each setting is named in messages and the activity log. */
export const SETTING_LABELS: Record<SettingKey, string> = {
  [SettingKey.Branding]: 'branding',
  [SettingKey.Seo]: 'search-engine defaults',
  [SettingKey.Contact]: 'contact details',
  [SettingKey.Hours]: 'opening hours',
  [SettingKey.Socials]: 'social links',
  [SettingKey.ContactHero]: 'the Contact page intro',
  [SettingKey.AboutIntro]: 'the About page text',
  [SettingKey.HomeHeadings]: 'homepage section headings',
  [SettingKey.SpecialitiesHero]: 'the Specialities page intro',
}

/** Messages returned by the content actions. */
export const CONTENT_RESULTS = {
  saved: 'Saved — the website is updated.',
  added: (kind: string) => `Added the ${kind} — it’s live on the website.`,
  deleted: (kind: string) => `Deleted the ${kind}.`,
  shown: (kind: string) => `The ${kind} is visible on the website.`,
  hidden: (kind: string) => `The ${kind} is hidden from the website.`,
  reordered: 'New order saved.',
  restored: 'Earlier version restored — the website is updated.',
  notFound: 'That item no longer exists. Reload the page.',
  listChanged: 'The list changed while you were reordering. Reload the page and try again.',
  slugTaken: 'Another speciality already uses this web address.',
  minActive: (kind: string) => `Keep at least one ${kind} visible.`,
  imageMissing: 'One of the chosen images was deleted. Pick another.',
  versionMismatch: 'That version belongs to something else.',
} as const

/** Arrow keys move the focal point by this much. */
export const FOCAL_POINT_KEY_STEP_PERCENT = 5
