import { integer, jsonb, pgTable, text, uuid } from 'drizzle-orm/pg-core'
import { listColumns, timestamps, updatedBy } from './columns'
import { contentIconEnum, heroSlideVariantEnum, linkActionEnum, specialityGroupEnum } from './enums'
import { media } from './media'
import { HERO_FOCUS_CENTER_PERCENT } from '@/constants/content'
import type { SettingKey } from '@/enums/content'
import type { HeroCta } from '@/types/content'
import type { RichTextDoc } from '@/types/rich-text'

const imageId = () => uuid().references(() => media.id, { onDelete: 'restrict' })

/**
 * Singletons (branding, contact, hours…): one row per key, value validated by `settingSchemas[key]`. The key is text,
 * not a Postgres enum, so a migration can add a key and its row in one go (D-047).
 */
export const settings = pgTable('settings', {
  key: text().$type<SettingKey>().primaryKey(),
  value: jsonb().$type<unknown>().notNull(),
  updatedAt: timestamps.updatedAt,
  ...updatedBy,
})

export const heroSlides = pgTable('hero_slides', {
  ...listColumns,
  variant: heroSlideVariantEnum().notNull(),
  /** Short name used by screen readers ("1 of 3: …"). */
  label: text().notNull(),
  /** Small line above the heading; blank uses the variant's default (tagline / emergency hours). */
  eyebrow: text(),
  title: text().notNull(),
  /** Trailing words of the heading shown in the accent colour. */
  titleAccent: text(),
  body: text().notNull(),
  imageId: imageId(),
  /** Point of the photo (0–100 % from the left / top) kept in view when the slide crops it. */
  imageFocusX: integer().notNull().default(HERO_FOCUS_CENTER_PERCENT),
  imageFocusY: integer().notNull().default(HERO_FOCUS_CENTER_PERCENT),
  ctas: jsonb().$type<HeroCta[]>().notNull().default([]),
})

export const specialities = pgTable('specialities', {
  ...listColumns,
  slug: text().notNull().unique(),
  name: text().notNull(),
  icon: contentIconEnum().notNull(),
  group: specialityGroupEnum().notNull(),
  summary: text().notNull(),
  description: jsonb().$type<RichTextDoc>().notNull(),
  highlights: text().array().notNull().default([]),
  imageId: imageId(),
})

export const facilities = pgTable('facilities', {
  ...listColumns,
  title: text().notNull(),
  description: text().notNull(),
  tag: text().notNull(),
  imageId: imageId(),
})

export const stats = pgTable('stats', {
  ...listColumns,
  value: integer().notNull(),
  suffix: text().notNull().default(''),
  label: text().notNull(),
})

export const testimonials = pgTable('testimonials', {
  ...listColumns,
  name: text().notNull(),
  /** Context under the name, e.g. "Cardiac patient". */
  role: text().notNull(),
  quote: text().notNull(),
})

export const faqs = pgTable('faqs', {
  ...listColumns,
  question: text().notNull(),
  answer: text().notNull(),
})

/** Contact shortcuts in the homepage help card. */
export const quickLinks = pgTable('quick_links', {
  ...listColumns,
  label: text().notNull(),
  /** Second line; blank shows the main phone number for Call. */
  description: text(),
  action: linkActionEnum().notNull(),
  /** Only for internal links. */
  href: text(),
})

export const aboutValues = pgTable('about_values', {
  ...listColumns,
  title: text().notNull(),
  description: text().notNull(),
  icon: contentIconEnum().notNull(),
})

export const milestones = pgTable('milestones', {
  ...listColumns,
  /** Free text so it can say "Today". */
  year: text().notNull(),
  text: text().notNull(),
})

export const qualityPoints = pgTable('quality_points', {
  ...listColumns,
  title: text().notNull(),
  description: text().notNull(),
  icon: contentIconEnum().notNull(),
})
