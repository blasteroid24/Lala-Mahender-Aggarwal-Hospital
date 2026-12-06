import { integer, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import type { MediaVariant } from '@/types/media'
import { userReference } from './columns'

/** Every uploaded image. Files live in object storage; keys are content-hashed so a replaced image gets a new URL. */
export const media = pgTable('media', {
  id: uuid().primaryKey().defaultRandom(),
  /** Storage key of the original file. */
  key: text().notNull().unique(),
  originalName: text().notNull(),
  mime: text().notNull(),
  width: integer().notNull(),
  height: integer().notNull(),
  bytes: integer().notNull(),
  /** Required — every image needs alt text (decorative use is decided by the component, not here). */
  alt: text().notNull(),
  /** Pre-generated WebP widths, smallest first. */
  variants: jsonb().$type<MediaVariant[]>().notNull(),
  uploadedBy: userReference(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  /** Soft delete — purged after 30 days (D-011). */
  deletedAt: timestamp({ withTimezone: true }),
})
