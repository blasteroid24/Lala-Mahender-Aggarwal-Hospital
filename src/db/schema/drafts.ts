import { jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import { adminModuleEnum } from './admin'
import { userReference } from './columns'
import { contentEntityEnum, draftOpEnum } from './enums'

/**
 * Unpublished website changes (stage 8, D-050). Shared by every admin: the preview shows the live content with these
 * applied, and Publish writes them through the normal save path (versions + activity log), then deletes them.
 * One row per item / setting (`entityId` = row id or setting key; a new item gets its id here and keeps it when
 * published); a list's new order is one row with `entityId` = `LIST_ENTITY_ID`.
 */
export const contentDrafts = pgTable(
  'content_drafts',
  {
    id: uuid().primaryKey().defaultRandom(),
    entity: contentEntityEnum().notNull(),
    entityId: text().notNull(),
    op: draftOpEnum().notNull(),
    /** Save: `{ values?, isActive? }` for list items, the value for settings. Reorder: `{ ids }`. Delete: null. */
    payload: jsonb().$type<unknown>(),
    /** What the live item looked like when the draft was started (null for a new item or a reorder) — Publish
     *  compares it with the live item to spot changes made by someone else in the meantime. */
    base: jsonb().$type<unknown>(),
    /** Who may publish or discard it: anyone with Edit on this module. */
    module: adminModuleEnum().notNull(),
    updatedBy: userReference(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [uniqueIndex().on(t.entity, t.entityId)],
)
