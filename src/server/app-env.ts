import 'server-only'
import { env } from '@/env'
import { AppEnv } from '@/enums/app-env'

/** True only on a developer's machine (APP_ENV=development, local database enforced by src/env.ts). */
export const IS_DEVELOPMENT_APP = env.APP_ENV === AppEnv.Development

/** Behaviour that differs between local development and production (D-044). */
export const APP_ENV_POLICY = {
  /** D-032: super admins must enrol 2FA. Skipped locally so testing needs no authenticator app. */
  requireSuperAdminTwoFactor: !IS_DEVELOPMENT_APP,
  /** `pnpm admin:create` creates a ready-to-use admin with a password, no email. In production it sends the
   *  normal claim email instead (D-015). */
  allowDirectAdminCreate: IS_DEVELOPMENT_APP,
  /** Developer-only screens such as /admin/ui-kit. */
  showDeveloperTools: IS_DEVELOPMENT_APP,
} as const
