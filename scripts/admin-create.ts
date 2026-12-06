/**
 * Create a super admin from the command line: `pnpm admin:create you@example.com`.
 *
 * - APP_ENV=development (local database only): asks for a name and password and creates a ready-to-use account —
 *   no email, no 2FA (D-044).
 * - Otherwise (production): emails the one-time set-up link to that address, like the login page does (D-015).
 *   Use it when the login page's set-up option is gone, e.g. every super admin has left.
 */
import './load-env'
import { randomUUID } from 'node:crypto'
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'
import { hashPassword } from 'better-auth/crypto'
import { eq } from 'drizzle-orm'
import { ACTIVITY_SUMMARIES } from '@/constants/admin/activity'
import { CREDENTIAL_PROVIDER_ID } from '@/constants/auth'
import { db } from '@/db'
import { account, user } from '@/db/schema'
import { env } from '@/env'
import { ActivityAction, ActivityArea, AdminRoute, RolePreset } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { presetPermissions } from '@/lib/permissions'
import { emailSchema, newPasswordSchema, personNameSchema } from '@/schemas/admin-users'
import { logActivity } from '@/server/admin/activity'
import { deliverInvite, issueInvite, revokeOpenInvites } from '@/server/admin/invites'
import { findUserIdByEmail, hasPassword, savePermissions } from '@/server/admin/users'
import { APP_ENV_POLICY } from '@/server/app-env'
import { readSetting } from '@/server/content/settings'
import type { Transaction } from '@/types/db'

const USAGE = 'Usage: pnpm admin:create <email>'

/** One readline for every question (piped input keeps working); answers to hidden questions aren't echoed. */
function createPrompter() {
  let isMuted = false
  const output = new Writable({
    write(chunk, encoding, callback) {
      if (!isMuted) process.stdout.write(chunk, encoding)
      callback()
    },
  })
  const readline = createInterface({ input: process.stdin, output, terminal: Boolean(process.stdin.isTTY) })
  // The iterator buffers lines, so answers piped in all at once aren't lost between questions
  const lines = readline[Symbol.asyncIterator]()
  return {
    async ask(question: string, isHidden = false) {
      process.stdout.write(question)
      isMuted = isHidden
      const { value } = await lines.next()
      isMuted = false
      if (isHidden || !process.stdin.isTTY) process.stdout.write('\n')
      return typeof value === 'string' ? value : ''
    },
    close: () => readline.close(),
  }
}

/** Make sure a pending (password-less) super admin exists for this email, with full permissions. */
async function upsertSuperAdmin(tx: Transaction, existingId: string | null, email: string, name: string) {
  const userId = existingId ?? randomUUID()
  if (existingId) {
    await tx.update(user).set({ name, role: RolePreset.SuperAdmin, deactivatedAt: null }).where(eq(user.id, userId))
  } else {
    await tx.insert(user).values({ id: userId, name, email, role: RolePreset.SuperAdmin })
  }
  await savePermissions(tx, userId, presetPermissions(RolePreset.SuperAdmin))
  return userId
}

async function createDirectly(email: string, existingId: string | null) {
  const prompter = createPrompter()
  try {
    const name = personNameSchema.parse(await prompter.ask('Full name: '))
    const password = await prompter.ask('Password (not shown): ', true)
    newPasswordSchema.parse(password)
    if ((await prompter.ask('Repeat password: ', true)) !== password) throw new Error('The passwords don’t match.')

    const passwordHash = await hashPassword(password)
    await db.transaction(async (tx) => {
      const userId = await upsertSuperAdmin(tx, existingId, email, name)
      await tx.update(user).set({ emailVerified: true }).where(eq(user.id, userId))
      await revokeOpenInvites(tx, userId)
      await tx.insert(account).values({
        id: randomUUID(),
        accountId: userId,
        providerId: CREDENTIAL_PROVIDER_ID,
        userId,
        password: passwordHash,
      })
      await logActivity(tx, {
        userId,
        scope: ActivityArea.Users,
        action: ActivityAction.InviteAccepted,
        entityId: userId,
        summary: ACTIVITY_SUMMARIES.superAdminCreated(name),
      })
    })
    console.info(`Super admin ${email} created. Sign in at ${env.BETTER_AUTH_URL}${AdminRoute.Login}`)
  } finally {
    prompter.close()
  }
}

async function sendSetupLink(email: string, existingId: string | null) {
  const branding = await readSetting(SettingKey.Branding)
  const invite = await db.transaction(async (tx) => {
    const userId = await upsertSuperAdmin(tx, existingId, email, branding.shortName)
    return issueInvite(tx, userId, null)
  })
  if (!invite) throw new Error('Too many set-up links for this address in the last hour. Try again later.')
  await deliverInvite({
    email,
    role: RolePreset.SuperAdmin,
    invite,
    inviterName: null,
    hospitalName: branding.shortName,
  })
  console.info(`Set-up link emailed to ${email}. It works once, for 48 hours.`)
}

async function main() {
  const parsedEmail = emailSchema.safeParse(process.argv.slice(2).find((arg) => arg !== '--'))
  if (!parsedEmail.success) throw new Error(USAGE)
  const email = parsedEmail.data

  const existingId = await findUserIdByEmail(db, email)
  if (existingId && (await hasPassword(db, existingId))) {
    throw new Error(`${email} already has an account. Change their role from the Users screen instead.`)
  }
  if (APP_ENV_POLICY.allowDirectAdminCreate) await createDirectly(email, existingId)
  else await sendSetupLink(email, existingId)
}

try {
  await main()
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await db.$client.end()
}
