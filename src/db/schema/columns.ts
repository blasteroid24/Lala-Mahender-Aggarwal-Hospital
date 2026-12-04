import { boolean, integer, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const timestamps = {
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
}

/** Better Auth user id of the last editor. The foreign key to `user` is added with the auth tables in stage 4. */
export const updatedBy = { updatedBy: text() }

/** Shared by every ordered, show/hide-able content list. */
export const listColumns = {
  id: uuid().primaryKey().defaultRandom(),
  position: integer().notNull().default(0),
  isActive: boolean().notNull().default(true),
  ...timestamps,
  ...updatedBy,
}
