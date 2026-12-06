import { twoFactorClient } from 'better-auth/client/plugins'
import { createAuthClient } from 'better-auth/react'
import { AUTH_API_BASE_PATH } from '@/constants/auth'

/** Browser side of Better Auth — sign-in, 2FA, password reset and change. Same origin, so no base URL. */
export const authClient = createAuthClient({
  basePath: AUTH_API_BASE_PATH,
  plugins: [twoFactorClient()],
})
