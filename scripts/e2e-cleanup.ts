/**
 * After `pnpm e2e`: removes what the run left behind, so the local database holds no test data — the e2e users
 * (their sessions, access and invites go with them), the test images (rows and stored files), and the activity-log
 * entries, saved versions and drafts written during the run. Development only (a local database).
 */
import './load-env'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { gte, inArray, like, or } from 'drizzle-orm'
import type { AnyPgColumn } from 'drizzle-orm/pg-core'
import { db } from '@/db'
import { activityLog, contentDrafts, contentVersions, media, user } from '@/db/schema'
import { env } from '@/env'
import { AppEnv } from '@/enums/app-env'
import { deleteObject } from '@/server/storage'
import { E2E_EMAIL_PATTERN, E2E_IMAGE_PATTERN, E2E_RUN_STARTED_FILE } from '../e2e/constants'

if (env.APP_ENV !== AppEnv.Development) {
  console.error('e2e-cleanup only runs with APP_ENV=development (a local database).')
  process.exit(1)
}

const startedAt = existsSync(E2E_RUN_STARTED_FILE) ? new Date(readFileSync(E2E_RUN_STARTED_FILE, 'utf8')) : null
const testUsers = (await db.select({ id: user.id }).from(user).where(like(user.email, E2E_EMAIL_PATTERN))).map(
  (row) => row.id,
)
const byTestUser = (column: AnyPgColumn) => (testUsers.length ? inArray(column, testUsers) : undefined)
const duringRun = (column: AnyPgColumn) => (startedAt ? gte(column, startedAt) : undefined)

const images = await db.select().from(media).where(like(media.originalName, E2E_IMAGE_PATTERN))

await db.transaction(async (tx) => {
  const activity = or(byTestUser(activityLog.userId), duringRun(activityLog.createdAt))
  if (activity) await tx.delete(activityLog).where(activity)
  const versions = or(byTestUser(contentVersions.createdBy), duringRun(contentVersions.createdAt))
  if (versions) await tx.delete(contentVersions).where(versions)
  const drafts = byTestUser(contentDrafts.updatedBy)
  if (drafts) await tx.delete(contentDrafts).where(drafts)
  if (images.length) {
    await tx.delete(media).where(
      inArray(
        media.id,
        images.map((row) => row.id),
      ),
    )
  }
  if (testUsers.length) await tx.delete(user).where(inArray(user.id, testUsers))
})
// Files last: if the database step had failed, the rows would still point at them
for (const row of images) {
  await Promise.all([row.key, ...row.variants.map((variant) => variant.key)].map((key) => deleteObject(key)))
}
rmSync(E2E_RUN_STARTED_FILE, { force: true })

console.log(
  `Removed e2e data: ${testUsers.length} users, ${images.length} images${startedAt ? `, activity and versions since ${startedAt.toISOString()}` : ''}.`,
)
process.exit(0)
