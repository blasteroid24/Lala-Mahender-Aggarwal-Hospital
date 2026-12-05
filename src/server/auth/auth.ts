import 'server-only'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { APIError, createAuthMiddleware } from 'better-auth/api'
import { nextCookies } from 'better-auth/next-js'
import { twoFactor } from 'better-auth/plugins'
import { eq } from 'drizzle-orm'
import { ACTIVITY_SUMMARIES } from '@/constants/admin/activity'
import { ADMIN_PANEL_LABEL } from '@/constants/admin/shell'
import {
  AUTH_API_BASE_PATH,
  AUTH_COOKIE_PREFIX,
  AUTH_RATE_LIMIT,
  BACKUP_CODE_COUNT,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_RESET_TTL_SECONDS,
  SESSION_EXPIRES_IN_SECONDS,
  SESSION_UPDATE_AGE_SECONDS,
} from '@/constants/auth'
import { AUTH_ERROR_MESSAGES } from '@/constants/admin/auth'
import { db } from '@/db'
import * as schema from '@/db/schema'
import { env } from '@/env'
import { ActivityAction, ActivityArea, AdminRoute, AdminSearchParam, RolePreset } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { logActivity } from '@/server/admin/activity'
import { getSetting } from '@/server/content/settings'
import { sendPasswordResetEmail } from '@/server/mail/templates'

const CHANGE_PASSWORD_PATH = '/change-password'
/** The two-factor plugin turns 2FA on after the first verified code, and off on disable. */
const TWO_FACTOR_TOGGLE_PATHS = new Set(['/two-factor/verify-totp', '/two-factor/disable'])

/** Account events Better Auth performs itself, written to the activity log. */
function logAccountEvent(userId: string, action: ActivityAction, summary: string) {
  return logActivity(db, { userId, scope: ActivityArea.Account, action, entityId: userId, summary })
}

async function isDeactivated(userId: string): Promise<boolean> {
  const [row] = await db
    .select({ deactivatedAt: schema.user.deactivatedAt })
    .from(schema.user)
    .where(eq(schema.user.id, userId))
  return Boolean(row?.deactivatedAt)
}

/**
 * Identity and sessions (D-012). Email + password only, no public sign-up: users are created by invite
 * (src/server/admin/invites.ts). Permissions are ours (D-013) — Better Auth only answers "who is this?".
 */
export const auth = betterAuth({
  appName: ADMIN_PANEL_LABEL,
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  basePath: AUTH_API_BASE_PATH,
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
      twoFactor: schema.twoFactor,
      rateLimit: schema.rateLimit,
    },
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: PASSWORD_MIN_LENGTH,
    maxPasswordLength: PASSWORD_MAX_LENGTH,
    resetPasswordTokenExpiresIn: PASSWORD_RESET_TTL_SECONDS,
    revokeSessionsOnPasswordReset: true,
    async sendResetPassword({ user, token }) {
      // Deactivated users can't sign in, so a reset link would only be confusing
      if (await isDeactivated(user.id)) return
      const branding = await getSetting(SettingKey.Branding)
      const url = `${env.BETTER_AUTH_URL}${AdminRoute.ResetPassword}?${AdminSearchParam.Token}=${encodeURIComponent(token)}`
      await sendPasswordResetEmail(user.email, branding.shortName, url)
    },
    async onPasswordReset({ user }) {
      await logAccountEvent(user.id, ActivityAction.PasswordReset, ACTIVITY_SUMMARIES.passwordReset)
    },
  },
  user: {
    additionalFields: {
      role: { type: Object.values(RolePreset), required: false, input: false, defaultValue: RolePreset.Viewer },
      deactivatedAt: { type: 'date', required: false, input: false },
    },
  },
  session: {
    expiresIn: SESSION_EXPIRES_IN_SECONDS,
    updateAge: SESSION_UPDATE_AGE_SECONDS,
  },
  // Password-reset tokens are stored hashed, like invite tokens
  verification: { storeIdentifier: 'hashed' },
  rateLimit: {
    enabled: true,
    storage: 'database',
    window: AUTH_RATE_LIMIT.window,
    max: AUTH_RATE_LIMIT.max,
    customRules: {
      '/sign-in/email': AUTH_RATE_LIMIT.signIn,
      '/request-password-reset': AUTH_RATE_LIMIT.passwordReset,
      '/reset-password': AUTH_RATE_LIMIT.passwordReset,
      '/two-factor/*': AUTH_RATE_LIMIT.twoFactor,
    },
  },
  // Not used: sign-up (invite only), self-service email change and account deletion (users are only deactivated)
  disabledPaths: ['/sign-up/email', '/change-email', '/delete-user', '/update-user'],
  advanced: { cookiePrefix: AUTH_COOKIE_PREFIX },
  databaseHooks: {
    user: {
      update: {
        async after(user, context) {
          if (!context || !TWO_FACTOR_TOGGLE_PATHS.has(context.path)) return
          await logAccountEvent(
            user.id,
            user.twoFactorEnabled ? ActivityAction.TwoFactorEnabled : ActivityAction.TwoFactorDisabled,
            user.twoFactorEnabled ? ACTIVITY_SUMMARIES.twoFactorEnabled : ACTIVITY_SUMMARIES.twoFactorDisabled,
          )
        },
      },
    },
    session: {
      create: {
        // D-016: a deactivated user can't start a session, whatever the password check said
        async before(session) {
          if (await isDeactivated(session.userId)) {
            throw new APIError('FORBIDDEN', { message: AUTH_ERROR_MESSAGES.deactivated })
          }
        },
      },
    },
  },
  hooks: {
    after: createAuthMiddleware(async (ctx) => {
      const userId = ctx.context.session?.user.id
      if (ctx.path !== CHANGE_PASSWORD_PATH || !userId || ctx.context.returned instanceof Error) return
      await logAccountEvent(userId, ActivityAction.PasswordChanged, ACTIVITY_SUMMARIES.passwordChanged)
    }),
  },
  plugins: [
    twoFactor({ backupCodeOptions: { amount: BACKUP_CODE_COUNT } }),
    // Must stay last: lets server actions set the session cookie
    nextCookies(),
  ],
})

export type AuthSession = typeof auth.$Infer.Session
