'use server'

import 'server-only'
import { randomUUID } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { ACTION_MESSAGES, AUTH_ERROR_MESSAGES, INVITE_PROBLEMS } from '@/constants/admin/auth'
import { USERS_COPY } from '@/constants/admin/users'
import { db } from '@/db'
import { user } from '@/db/schema'
import { env } from '@/env'
import { ActionStatus, AdminRoute, AdminSearchParam, LoginNotice, RolePreset } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { RateLimitScope } from '@/enums/rate-limit'
import { presetPermissions } from '@/lib/permissions'
import { acceptInviteSchema } from '@/schemas/admin-users'
import { acceptInvite, deliverInvite, issueInvite } from '@/server/admin/invites'
import { findUserIdByEmail, hasActiveSuperAdmin, hasPassword, savePermissions } from '@/server/admin/users'
import { auth } from '@/server/auth/auth'
import { getSetting } from '@/server/content/settings'
import { clientIp, withinRateLimit } from '@/server/rate-limit'
import type { ActionResult } from '@/types/admin/actions'

/**
 * D-015: while no super admin has set a password, anyone on the login page may ask for the set-up link — but it
 * only ever goes to SUPER_ADMIN_EMAIL, so asking gains nothing. Rate-limited like invites.
 */
export async function claimSuperAdmin(): Promise<ActionResult> {
  if (!(await withinRateLimit(RateLimitScope.ClaimSuperAdmin, await clientIp()))) {
    return { status: ActionStatus.Error, message: ACTION_MESSAGES.tooMany }
  }
  const email = env.SUPER_ADMIN_EMAIL?.toLowerCase()
  if (!email || (await hasActiveSuperAdmin()))
    return { status: ActionStatus.Error, message: AUTH_ERROR_MESSAGES.generic }

  const existingId = await findUserIdByEmail(db, email)
  // An existing account with a password must not be promoted by a button anyone can press — use the CLI
  if (existingId && (await hasPassword(db, existingId))) {
    return { status: ActionStatus.Error, message: AUTH_ERROR_MESSAGES.generic }
  }

  const branding = await getSetting(SettingKey.Branding)
  const invite = await db.transaction(async (tx) => {
    let userId = existingId
    if (userId) {
      await tx.update(user).set({ role: RolePreset.SuperAdmin, deactivatedAt: null }).where(eq(user.id, userId))
    } else {
      userId = randomUUID()
      await tx.insert(user).values({ id: userId, name: branding.shortName, email, role: RolePreset.SuperAdmin })
    }
    await savePermissions(tx, userId, presetPermissions(RolePreset.SuperAdmin))
    return issueInvite(tx, userId, null)
  })
  if (!invite) return { status: ActionStatus.Error, message: USERS_COPY.results.tooManyInvites }
  await deliverInvite({
    email,
    role: RolePreset.SuperAdmin,
    invite,
    inviterName: null,
    hospitalName: branding.shortName,
  })
  redirect(`${AdminRoute.Login}?${AdminSearchParam.Notice}=${LoginNotice.SetupSent}`)
}

/** Set the password from an invite link, then sign straight in. */
export async function acceptInviteAction(input: unknown): Promise<ActionResult> {
  const parsed = acceptInviteSchema.safeParse(input)
  if (!parsed.success) {
    return { status: ActionStatus.Invalid, message: parsed.error.issues[0]?.message ?? AUTH_ERROR_MESSAGES.generic }
  }
  if (!(await withinRateLimit(RateLimitScope.AcceptInvite, await clientIp()))) {
    return { status: ActionStatus.Error, message: ACTION_MESSAGES.tooMany }
  }
  const { token, name, password } = parsed.data
  const result = await acceptInvite(token, name, password)
  if (result.problem) return { status: ActionStatus.Error, message: INVITE_PROBLEMS[result.problem].title }

  // nextCookies() sets the session cookie on this response
  await auth.api.signInEmail({ body: { email: result.invite.email, password }, headers: await headers() })
  redirect(AdminRoute.Overview)
}
