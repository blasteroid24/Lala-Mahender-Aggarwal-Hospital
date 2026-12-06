'use server'

import 'server-only'
import { randomUUID } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { refresh } from 'next/cache'
import { ACTIVITY_SUMMARIES } from '@/constants/admin/activity'
import { ACTION_MESSAGES } from '@/constants/admin/auth'
import { MODULE_LABELS, ROLE_LABELS, USERS_COPY } from '@/constants/admin/users'
import { db } from '@/db'
import { user } from '@/db/schema'
import type { RolePreset } from '@/enums/admin'
import { ActionStatus, ActivityAction, ActivityArea } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { editableModules, isSuperAdmin } from '@/lib/permissions'
import { inviteUserSchema, updateUserAccessSchema, userIdSchema } from '@/schemas/admin-users'
import { logActivity } from '@/server/admin/activity'
import { deliverInvite, issueInvite, revokeOpenInvites } from '@/server/admin/invites'
import {
  findUserById,
  findUserIdByEmail,
  hasPassword,
  otherActiveSuperAdminCount,
  permissionsForRole,
  revokeSessions,
  savePermissions,
} from '@/server/admin/users'
import { requireActionSuperAdmin } from '@/server/auth/session'
import { getSetting } from '@/server/content/settings'
import { sendAccessChangedEmail, sendDeactivatedEmail } from '@/server/mail/templates'
import type { ActionResult } from '@/types/admin/actions'
import type { CurrentAdmin } from '@/types/admin/auth'

// Every action here is super-admin only (D-034) and re-checks that on the server — the Users screen being hidden
// from everyone else is not the protection.

const success = (message: string): ActionResult => ({ status: ActionStatus.Success, message })
const failure = (message: string): ActionResult => ({ status: ActionStatus.Error, message })
const invalid = (message: string): ActionResult => ({ status: ActionStatus.Invalid, message })

async function hospitalName() {
  return (await getSetting(SettingKey.Branding)).shortName
}

/** Changing yourself could lock you out; removing the last super admin would leave nobody to manage users. */
async function guardTarget(admin: CurrentAdmin, target: { id: string; role: RolePreset }, keepsSuperAdmin: boolean) {
  if (target.id === admin.id) return USERS_COPY.results.notYourself
  if (isSuperAdmin(target.role) && !keepsSuperAdmin && (await otherActiveSuperAdminCount(db, target.id)) === 0) {
    return USERS_COPY.results.lastSuperAdmin
  }
  return null
}

export async function inviteUser(input: unknown): Promise<ActionResult> {
  const admin = await requireActionSuperAdmin()
  const parsed = inviteUserSchema.safeParse(input)
  if (!parsed.success) return invalid(parsed.error.issues[0]?.message ?? ACTION_MESSAGES.failed)
  const { name, email, role } = parsed.data
  if (await findUserIdByEmail(db, email)) return invalid(USERS_COPY.results.emailTaken)

  const userId = randomUUID()
  const invite = await db.transaction(async (tx) => {
    await tx.insert(user).values({ id: userId, name, email, role })
    await savePermissions(tx, userId, permissionsForRole(role, parsed.data.permissions))
    await logActivity(tx, {
      userId: admin.id,
      scope: ActivityArea.Users,
      action: ActivityAction.Invited,
      entityId: userId,
      summary: ACTIVITY_SUMMARIES.invited(name, ROLE_LABELS[role]),
    })
    return issueInvite(tx, userId, admin.id)
  })
  refresh()
  if (!invite) return failure(USERS_COPY.results.tooManyInvites)
  try {
    await deliverInvite({ email, role, invite, inviterName: admin.name, hospitalName: await hospitalName() })
  } catch (error) {
    console.error('Invite email failed', error)
    return failure(USERS_COPY.results.inviteSavedEmailFailed)
  }
  return success(USERS_COPY.results.inviteSent(email))
}

export async function updateUserAccess(input: unknown): Promise<ActionResult> {
  const admin = await requireActionSuperAdmin()
  const parsed = updateUserAccessSchema.safeParse(input)
  if (!parsed.success) return invalid(parsed.error.issues[0]?.message ?? ACTION_MESSAGES.failed)
  const { userId, role } = parsed.data
  const target = await findUserById(db, userId)
  if (!target) return failure(USERS_COPY.results.notFound)
  const problem = await guardTarget(admin, target, isSuperAdmin(role))
  if (problem) return failure(problem)

  const permissions = permissionsForRole(role, parsed.data.permissions)
  await db.transaction(async (tx) => {
    await tx.update(user).set({ role }).where(eq(user.id, userId))
    await savePermissions(tx, userId, permissions)
    await logActivity(tx, {
      userId: admin.id,
      scope: ActivityArea.Users,
      action: ActivityAction.PermissionsChanged,
      entityId: userId,
      summary: ACTIVITY_SUMMARIES.permissionsChanged(target.name, ROLE_LABELS[role]),
    })
  })
  refresh()
  // Only people who have joined get told; an invite email will describe the access anyway
  if (!target.deactivatedAt && (await hasPassword(db, userId))) {
    try {
      await sendAccessChangedEmail(target.email, await hospitalName(), {
        changedBy: admin.name,
        roleLabel: ROLE_LABELS[role],
        editableSections: isSuperAdmin(role)
          ? null
          : editableModules(permissions).map((module) => MODULE_LABELS[module]),
      })
    } catch (error) {
      console.error('Access-changed email failed', error)
    }
  }
  return success(USERS_COPY.results.accessSaved(target.name))
}

export async function resendInvite(input: unknown): Promise<ActionResult> {
  const admin = await requireActionSuperAdmin()
  const parsed = userIdSchema.safeParse(input)
  if (!parsed.success) return failure(USERS_COPY.results.notFound)
  const target = await findUserById(db, parsed.data.userId)
  if (!target || target.deactivatedAt) return failure(USERS_COPY.results.notFound)
  if (await hasPassword(db, target.id)) return failure(USERS_COPY.results.notInvited)

  const invite = await db.transaction(async (tx) => {
    const issued = await issueInvite(tx, target.id, admin.id)
    if (!issued) return null
    await logActivity(tx, {
      userId: admin.id,
      scope: ActivityArea.Users,
      action: ActivityAction.InviteResent,
      entityId: target.id,
      summary: ACTIVITY_SUMMARIES.inviteResent(target.name),
    })
    return issued
  })
  refresh()
  if (!invite) return failure(USERS_COPY.results.tooManyInvites)
  try {
    await deliverInvite({
      email: target.email,
      role: target.role,
      invite,
      inviterName: admin.name,
      hospitalName: await hospitalName(),
    })
  } catch (error) {
    console.error('Invite email failed', error)
    return failure(USERS_COPY.results.inviteSavedEmailFailed)
  }
  return success(USERS_COPY.results.inviteResent(target.email))
}

export async function revokeInvite(input: unknown): Promise<ActionResult> {
  const admin = await requireActionSuperAdmin()
  const parsed = userIdSchema.safeParse(input)
  if (!parsed.success) return failure(USERS_COPY.results.notFound)
  const target = await findUserById(db, parsed.data.userId)
  if (!target) return failure(USERS_COPY.results.notFound)
  if (await hasPassword(db, target.id)) return failure(USERS_COPY.results.notInvited)

  await db.transaction(async (tx) => {
    await revokeOpenInvites(tx, target.id)
    await logActivity(tx, {
      userId: admin.id,
      scope: ActivityArea.Users,
      action: ActivityAction.InviteRevoked,
      entityId: target.id,
      summary: ACTIVITY_SUMMARIES.inviteRevoked(target.name),
    })
  })
  refresh()
  return success(USERS_COPY.results.inviteRevoked(target.name))
}

export async function deactivateUser(input: unknown): Promise<ActionResult> {
  const admin = await requireActionSuperAdmin()
  const parsed = userIdSchema.safeParse(input)
  if (!parsed.success) return failure(USERS_COPY.results.notFound)
  const target = await findUserById(db, parsed.data.userId)
  if (!target) return failure(USERS_COPY.results.notFound)
  if (target.deactivatedAt) return success(USERS_COPY.results.deactivated(target.name))
  const problem = await guardTarget(admin, target, false)
  if (problem) return failure(problem)

  const hadJoined = await hasPassword(db, target.id)
  await db.transaction(async (tx) => {
    await tx.update(user).set({ deactivatedAt: new Date() }).where(eq(user.id, target.id))
    await revokeOpenInvites(tx, target.id)
    await revokeSessions(tx, target.id)
    await logActivity(tx, {
      userId: admin.id,
      scope: ActivityArea.Users,
      action: ActivityAction.Deactivated,
      entityId: target.id,
      summary: ACTIVITY_SUMMARIES.deactivated(target.name),
    })
  })
  refresh()
  if (hadJoined) {
    try {
      await sendDeactivatedEmail(target.email, await hospitalName(), { changedBy: admin.name })
    } catch (error) {
      console.error('Deactivation email failed', error)
    }
  }
  return success(USERS_COPY.results.deactivated(target.name))
}

export async function reactivateUser(input: unknown): Promise<ActionResult> {
  const admin = await requireActionSuperAdmin()
  const parsed = userIdSchema.safeParse(input)
  if (!parsed.success) return failure(USERS_COPY.results.notFound)
  const target = await findUserById(db, parsed.data.userId)
  if (!target) return failure(USERS_COPY.results.notFound)

  await db.transaction(async (tx) => {
    await tx.update(user).set({ deactivatedAt: null }).where(eq(user.id, target.id))
    await logActivity(tx, {
      userId: admin.id,
      scope: ActivityArea.Users,
      action: ActivityAction.Reactivated,
      entityId: target.id,
      summary: ACTIVITY_SUMMARIES.reactivated(target.name),
    })
  })
  refresh()
  return success(USERS_COPY.results.reactivated(target.name))
}
