import 'server-only'
import { randomUUID } from 'node:crypto'
import { hashPassword } from 'better-auth/crypto'
import { and, count, eq, gte, isNull } from 'drizzle-orm'
import { ACTIVITY_SUMMARIES } from '@/constants/admin/activity'
import { ROLE_LABELS } from '@/constants/admin/users'
import {
  CREDENTIAL_PROVIDER_ID,
  INVITE_SEND_WINDOW_SECONDS,
  INVITE_SENDS_PER_HOUR,
  INVITE_TTL_SECONDS,
  MS_PER_SECOND,
} from '@/constants/auth'
import { db } from '@/db'
import { account, invitations, user } from '@/db/schema'
import { env } from '@/env'
import {
  ActivityAction,
  ActivityArea,
  AdminRoute,
  AdminSearchParam,
  InviteLinkProblem,
  RolePreset,
} from '@/enums/admin'
import { formatDateTime } from '@/lib/admin-format'
import { logActivity } from '@/server/admin/activity'
import { createLinkToken, hashLinkToken } from '@/server/auth/tokens'
import { sendInviteEmail } from '@/server/mail/templates'
import type { InviteCheck, IssuedInvite, PendingInvite } from '@/types/admin/invites'
import type { DbExecutor } from '@/types/db'

const openInvite = (userId: string) =>
  and(eq(invitations.userId, userId), isNull(invitations.usedAt), isNull(invitations.revokedAt))

/** Cancel the user's open invite link, if any. */
export async function revokeOpenInvites(executor: DbExecutor, userId: string) {
  await executor.update(invitations).set({ revokedAt: new Date() }).where(openInvite(userId))
}

/**
 * New single-use link for a user who hasn't set a password yet; any older link stops working (D-014).
 * Returns null when the user has had too many links in the last hour.
 */
export async function issueInvite(
  executor: DbExecutor,
  userId: string,
  invitedBy: string | null,
): Promise<IssuedInvite | null> {
  const since = new Date(Date.now() - INVITE_SEND_WINDOW_SECONDS * MS_PER_SECOND)
  const [recent] = await executor
    .select({ value: count() })
    .from(invitations)
    .where(and(eq(invitations.userId, userId), gte(invitations.createdAt, since)))
  if ((recent?.value ?? 0) >= INVITE_SENDS_PER_HOUR) return null

  await revokeOpenInvites(executor, userId)
  const token = createLinkToken()
  const expiresAt = new Date(Date.now() + INVITE_TTL_SECONDS * MS_PER_SECOND)
  await executor.insert(invitations).values({ userId, tokenHash: hashLinkToken(token), expiresAt, invitedBy })
  return { token, expiresAt }
}

export function inviteUrl(token: string): string {
  return `${env.BETTER_AUTH_URL}${AdminRoute.AcceptInvite}?${AdminSearchParam.Token}=${encodeURIComponent(token)}`
}

/** Email the link. Call after the transaction commits, so a failed email never leaves a half-made invite. */
export async function deliverInvite(options: {
  email: string
  role: RolePreset
  invite: IssuedInvite
  inviterName: string | null
  hospitalName: string
}) {
  await sendInviteEmail(options.email, options.hospitalName, {
    url: inviteUrl(options.invite.token),
    expiresAt: formatDateTime(options.invite.expiresAt.toISOString()),
    inviterName: options.inviterName,
    roleLabel: ROLE_LABELS[options.role],
  })
}

/** Whether an invite token can still be used, and for whom. */
export async function checkInvite(token: string): Promise<InviteCheck> {
  const [row] = await db
    .select({
      userId: invitations.userId,
      expiresAt: invitations.expiresAt,
      usedAt: invitations.usedAt,
      revokedAt: invitations.revokedAt,
      name: user.name,
      email: user.email,
      deactivatedAt: user.deactivatedAt,
    })
    .from(invitations)
    .innerJoin(user, eq(user.id, invitations.userId))
    .where(eq(invitations.tokenHash, hashLinkToken(token)))
  if (!row) return { problem: InviteLinkProblem.Invalid }
  if (row.usedAt) return { problem: InviteLinkProblem.Used }
  if (row.revokedAt || row.deactivatedAt) return { problem: InviteLinkProblem.Revoked }
  if (row.expiresAt <= new Date()) return { problem: InviteLinkProblem.Expired }
  const invite: PendingInvite = { userId: row.userId, name: row.name, email: row.email }
  return { invite }
}

/**
 * Set the password and use up the link — all or nothing. The invitation row is locked so two tabs can't both
 * accept the same link.
 */
export async function acceptInvite(token: string, name: string, password: string): Promise<InviteCheck> {
  const passwordHash = await hashPassword(password)
  return db.transaction(async (tx) => {
    const [row] = await tx
      .select({
        id: invitations.id,
        userId: invitations.userId,
        expiresAt: invitations.expiresAt,
        usedAt: invitations.usedAt,
        revokedAt: invitations.revokedAt,
        invitedBy: invitations.invitedBy,
      })
      .from(invitations)
      .where(eq(invitations.tokenHash, hashLinkToken(token)))
      .for('update')
    if (!row) return { problem: InviteLinkProblem.Invalid }
    if (row.usedAt) return { problem: InviteLinkProblem.Used }
    if (row.revokedAt) return { problem: InviteLinkProblem.Revoked }
    if (row.expiresAt <= new Date()) return { problem: InviteLinkProblem.Expired }

    const [invited] = await tx
      .update(user)
      .set({ name, emailVerified: true })
      .where(and(eq(user.id, row.userId), isNull(user.deactivatedAt)))
      .returning({ email: user.email, role: user.role })
    if (!invited) return { problem: InviteLinkProblem.Revoked }

    await tx.insert(account).values({
      id: randomUUID(),
      accountId: row.userId,
      providerId: CREDENTIAL_PROVIDER_ID,
      userId: row.userId,
      password: passwordHash,
    })
    await tx.update(invitations).set({ usedAt: new Date() }).where(eq(invitations.id, row.id))
    const isFirstSuperAdmin = row.invitedBy === null && invited.role === RolePreset.SuperAdmin
    await logActivity(tx, {
      userId: row.userId,
      scope: ActivityArea.Users,
      action: ActivityAction.InviteAccepted,
      entityId: row.userId,
      summary: isFirstSuperAdmin ? ACTIVITY_SUMMARIES.superAdminClaimed : ACTIVITY_SUMMARIES.inviteAccepted,
    })
    return { invite: { userId: row.userId, name, email: invited.email } }
  })
}
