/** Where the app is running (env APP_ENV). Unset means production, so a forgotten variable never relaxes security. */
export enum AppEnv {
  /** A developer's machine against the local Docker database: 2FA skipped, `pnpm admin:create` makes admins directly. */
  Development = 'development',
  /** Vercel (and any non-local database): every security check on. */
  Production = 'production',
}
