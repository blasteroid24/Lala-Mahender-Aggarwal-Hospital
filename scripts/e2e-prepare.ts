/**
 * Before `pnpm e2e`: clears the sign-in / reset / action rate-limit counters, so repeated local runs don't lock
 * themselves out. Refuses to run outside development (APP_ENV=development only works with a local database).
 */
import './load-env'
import { db } from '@/db'
import { rateLimit } from '@/db/schema'
import { env } from '@/env'
import { AppEnv } from '@/enums/app-env'

if (env.APP_ENV !== AppEnv.Development) {
  console.error('e2e-prepare only runs with APP_ENV=development (a local database).')
  process.exit(1)
}
await db.delete(rateLimit)
console.log('Rate-limit counters cleared for the e2e run.')
process.exit(0)
