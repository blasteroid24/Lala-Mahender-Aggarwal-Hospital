/**
 * Before `pnpm e2e`: clears the sign-in / reset / action rate-limit counters, so repeated local runs don't lock
 * themselves out, and notes when the run started (e2e-cleanup removes what it writes). Refuses to run outside
 * development (APP_ENV=development only works with a local database).
 */
import './load-env'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { db } from '@/db'
import { rateLimit } from '@/db/schema'
import { env } from '@/env'
import { AppEnv } from '@/enums/app-env'
import { E2E_RUN_STARTED_FILE } from '../e2e/constants'

if (env.APP_ENV !== AppEnv.Development) {
  console.error('e2e-prepare only runs with APP_ENV=development (a local database).')
  process.exit(1)
}
await db.delete(rateLimit)
mkdirSync(dirname(E2E_RUN_STARTED_FILE), { recursive: true })
writeFileSync(E2E_RUN_STARTED_FILE, new Date().toISOString())
console.log('Rate-limit counters cleared for the e2e run.')
process.exit(0)
