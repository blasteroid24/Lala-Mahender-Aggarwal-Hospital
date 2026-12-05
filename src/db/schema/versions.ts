import { index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { userReference } from './columns'
import { contentEntityEnum } from './enums'

/** Snapshot written on every save; the last 10 per entity are kept and can be restored (D-008). */
export const contentVersions = pgTable(
  'content_versions',
  {
    id: uuid().primaryKey().defaultRandom(),
    entity: contentEntityEnum().notNull(),
    /** Row id, or the setting key for settings. */
    entityId: text().notNull(),
    snapshot: jsonb().notNull(),
    createdBy: userReference(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.entity, t.entityId, t.createdAt)],
)
