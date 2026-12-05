import { toNextJsHandler } from 'better-auth/next-js'
import { auth } from '@/server/auth/auth'

/** Better Auth's endpoints (sign-in, sign-out, password reset, 2FA) — rate-limited in src/server/auth/auth.ts. */
export const { GET, POST } = toNextJsHandler(auth)
