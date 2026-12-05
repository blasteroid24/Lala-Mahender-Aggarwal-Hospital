/** Permissions, invitations and the activity log (D-013, D-014, D-017). */
import { sql } from 'drizzle-orm'
import { index, pgEnum, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import { AccessLevel, ActivityAction, ActivityArea, AdminModule } from '@/enums/admin'
import { user } from './auth'

export const adminModuleEnum = pgEnum('admin_module', AdminModule)
export const accessLevelEnum = pgEnum('access_level', AccessLevel)
export const activityActionEnum = pgEnum('activity_action', ActivityAction)
export const activityScopeEnum = pgEnum('activity_scope', [
  ...(Object.values(AdminModule) as [AdminModule, ...AdminModule[]]),
  ...Object.values(ActivityArea),
])

/** One row per user × module. Filled from the role preset on invite, then adjustable by a super admin. */
export const userPermissions = pgTable(
  'user_permissions',
  {
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    module: adminModuleEnum().notNull(),
    level: accessLevelEnum().notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.module] })],
)

/** Invite (and first-super-admin) links. Only the SHA-256 of the token is stored; a link works once. */
export const invitations = pgTable(
  'invitations',
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    tokenHash: text().notNull(),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    usedAt: timestamp({ withTimezone: true }),
    /** Set when revoked by a super admin or replaced by a resend. */
    revokedAt: timestamp({ withTimezone: true }),
    /** Null for the first super admin (claimed from the login page or the CLI). */
    invitedBy: text().references(() => user.id, { onDelete: 'set null' }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex().on(t.tokenHash),
    // At most one usable link per user
    uniqueIndex('invitations_one_open_per_user')
      .on(t.userId)
      .where(sql`${t.usedAt} is null and ${t.revokedAt} is null`),
  ],
)

/** Who changed what, when (D-017). Written in the same transaction as the change. */
export const activityLog = pgTable(
  'activity_log',
  {
    id: uuid().primaryKey().defaultRandom(),
    /** Who did it. Users are never deleted (D-016), so this always resolves. */
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'restrict' }),
    scope: activityScopeEnum().notNull(),
    action: activityActionEnum().notNull(),
    /** Id of the changed record (a user id for user management). */
    entityId: text(),
    /** One readable line, e.g. "Invited Riya Malhotra as Editor". */
    summary: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.createdAt), index().on(t.userId, t.createdAt), index().on(t.scope, t.createdAt)],
)
