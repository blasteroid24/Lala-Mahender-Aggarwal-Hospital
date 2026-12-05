import { boolean, integer, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { user } from './auth'

export const timestamps = {
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
}

/** Id of the admin who last edited the row. Kept if that user is ever removed (users are only deactivated). */
export const userReference = () => text().references(() => user.id, { onDelete: 'set null' })

export const updatedBy = { updatedBy: userReference() }

/** Shared by every ordered, show/hide-able content list. */
export const listColumns = {
  id: uuid().primaryKey().defaultRandom(),
  position: integer().notNull().default(0),
  isActive: boolean().notNull().default(true),
  ...timestamps,
  ...updatedBy,
}
