/**
 * Better Auth tables (D-012, D-038): core user/session/account/verification, the two-factor plugin and database
 * rate limiting. Field names follow Better Auth's schema (better-auth 1.7); `role` and `deactivatedAt` are our
 * additional user fields (declared in src/server/auth/auth.ts too).
 */
import { bigint, boolean, index, integer, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { RolePreset } from '@/enums/admin'

export const rolePresetEnum = pgEnum('role_preset', RolePreset)

const createdAt = timestamp({ withTimezone: true }).notNull().defaultNow()
const updatedAt = timestamp({ withTimezone: true })
  .notNull()
  .defaultNow()
  .$onUpdate(() => new Date())

export const user = pgTable('user', {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  emailVerified: boolean().notNull().default(false),
  image: text(),
  /** Preset the user was invited with — fills their permission matrix; SuperAdmin bypasses it (D-013). */
  role: rolePresetEnum().notNull().default(RolePreset.Viewer),
  /** Set when deactivated (D-016): sign-in is refused and sessions are revoked. Users are never deleted. */
  deactivatedAt: timestamp({ withTimezone: true }),
  twoFactorEnabled: boolean().default(false),
  createdAt,
  updatedAt,
})

export const session = pgTable(
  'session',
  {
    id: text().primaryKey(),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    token: text().notNull().unique(),
    ipAddress: text(),
    userAgent: text(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    createdAt,
    updatedAt,
  },
  (t) => [index().on(t.userId)],
)

export const account = pgTable(
  'account',
  {
    id: text().primaryKey(),
    accountId: text().notNull(),
    providerId: text().notNull(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    accessToken: text(),
    refreshToken: text(),
    idToken: text(),
    accessTokenExpiresAt: timestamp({ withTimezone: true }),
    refreshTokenExpiresAt: timestamp({ withTimezone: true }),
    scope: text(),
    /** Scrypt hash, only on the `credential` account. */
    password: text(),
    createdAt,
    updatedAt,
  },
  (t) => [index().on(t.userId)],
)

/** Short-lived tokens (password reset, 2FA sign-in step). Identifiers are stored hashed. */
export const verification = pgTable(
  'verification',
  {
    id: text().primaryKey(),
    identifier: text().notNull(),
    value: text().notNull(),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [index().on(t.identifier)],
)

export const twoFactor = pgTable(
  'two_factor',
  {
    id: text().primaryKey(),
    /** Encrypted with BETTER_AUTH_SECRET. */
    secret: text().notNull(),
    backupCodes: text().notNull(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    verified: boolean().default(true),
    failedVerificationCount: integer().default(0),
    lockedUntil: timestamp({ withTimezone: true }),
  },
  (t) => [index().on(t.secret), index().on(t.userId)],
)

export const rateLimit = pgTable('rate_limit', {
  id: text().primaryKey(),
  key: text().notNull().unique(),
  count: integer().notNull(),
  lastRequest: bigint({ mode: 'number' }).notNull(),
})
