/**
 * Authentication limits and lifetimes (D-012 – D-015, D-032). No path-alias imports: src/env.ts loads this file
 * from next.config.ts.
 */
import { RateLimitScope } from '../enums/rate-limit'

export const MS_PER_SECOND = 1000
const SECONDS_PER_MINUTE = 60
const SECONDS_PER_HOUR = 60 * SECONDS_PER_MINUTE
const SECONDS_PER_DAY = 24 * SECONDS_PER_HOUR

/** BETTER_AUTH_SECRET must be at least this long. */
export const AUTH_SECRET_MIN_LENGTH = 32

export const PASSWORD_MIN_LENGTH = 12
export const PASSWORD_MAX_LENGTH = 128

/** Sessions last 7 days and are extended (at most once a day) while the user keeps using the panel. */
export const SESSION_EXPIRES_IN_SECONDS = 7 * SECONDS_PER_DAY
export const SESSION_UPDATE_AGE_SECONDS = SECONDS_PER_DAY

/** Invite and first-admin links work once, for 48 hours (D-014). */
export const INVITE_TTL_SECONDS = 48 * SECONDS_PER_HOUR
/** Password-reset links work once, for 1 hour (D-014). */
export const PASSWORD_RESET_TTL_SECONDS = SECONDS_PER_HOUR

/** Bytes of randomness in an invite token (sent in the link; only its SHA-256 hash is stored). */
export const INVITE_TOKEN_BYTES = 32
/** An invite can be (re)sent at most this many times per user per hour — stops the button being used to spam. */
export const INVITE_SENDS_PER_HOUR = 5
export const INVITE_SEND_WINDOW_SECONDS = SECONDS_PER_HOUR

/** Rate limits on the auth endpoints (per IP), stored in Postgres so they hold across serverless instances. */
export const AUTH_RATE_LIMIT = {
  window: SECONDS_PER_MINUTE,
  max: 60,
  signIn: { window: 10 * SECONDS_PER_MINUTE, max: 10 },
  passwordReset: { window: SECONDS_PER_HOUR, max: 5 },
  twoFactor: { window: 10 * SECONDS_PER_MINUTE, max: 10 },
} as const

/** Limits on server actions that Better Auth's own limiter doesn't cover (stage 6). */
export const ACTION_RATE_LIMITS: Record<RateLimitScope, { window: number; max: number }> = {
  [RateLimitScope.AcceptInvite]: { window: 10 * SECONDS_PER_MINUTE, max: 10 },
  [RateLimitScope.ClaimSuperAdmin]: { window: SECONDS_PER_HOUR, max: 5 },
  [RateLimitScope.Upload]: { window: 10 * SECONDS_PER_MINUTE, max: 120 },
  [RateLimitScope.ContentDraft]: { window: 10 * SECONDS_PER_MINUTE, max: 300 },
  [RateLimitScope.Publish]: { window: 10 * SECONDS_PER_MINUTE, max: 30 },
}

/** Rate-limit rows written by the app (not Better Auth) start with this, so the two never share a key. */
export const ACTION_RATE_LIMIT_KEY_PREFIX = 'action'

/** Better Auth's API is mounted here (src/app/api/auth/[...all]/route.ts). */
export const AUTH_API_BASE_PATH = '/api/auth'

/** Cookie prefix — cookies are named `lmah.session_token` etc. */
export const AUTH_COOKIE_PREFIX = 'lmah'

/** TOTP codes are 6 digits; backup codes are 10 characters plus a dash. */
export const TOTP_CODE_LENGTH = 6
export const BACKUP_CODE_COUNT = 10

/** Better Auth's provider id for email + password accounts. */
export const CREDENTIAL_PROVIDER_ID = 'credential'

/** HTTP statuses the auth screens react to. */
export const HTTP_STATUS = { unauthorized: 401, tooManyRequests: 429 } as const

/** Better Auth error code when the 2FA step of a sign-in has expired or its cookie is gone. */
export const TWO_FACTOR_EXPIRED_ERROR_CODE = 'INVALID_TWO_FACTOR_COOKIE'

/** Query parameter of an otpauth:// URI that holds the shared secret (shown for manual entry). */
export const TOTP_SECRET_PARAM = 'secret'
/** Side of the enrolment QR code. */
export const TOTP_QR_SIZE_PX = 176
