import 'server-only'
import { and, asc, eq, isNull, max, ne } from 'drizzle-orm'
import { CREDENTIAL_PROVIDER_ID } from '@/constants/auth'
import { db } from '@/db'
import { account, invitations, session, user, userPermissions } from '@/db/schema'
import { AdminModule, RolePreset } from '@/enums/admin'
import { adminUserStatus } from '@/lib/admin-users'
import { clampPermissions, isSuperAdmin, presetPermissions, toPermissionMatrix } from '@/lib/permissions'
import type { PermissionMatrix } from '@/types/admin/permissions'
import type { AdminUser } from '@/types/admin/users'
import type { DbExecutor } from '@/types/db'

/** Everyone who can (or was invited to) sign in, for the Users screen. */
export async function listAdminUsers(): Promise<AdminUser[]> {
  const [users, passwords, lastSessions, openInvites, permissionRows] = await Promise.all([
    db
      .select({ id: user.id, name: user.name, email: user.email, role: user.role, deactivatedAt: user.deactivatedAt })
      .from(user)
      .orderBy(asc(user.name)),
    db.select({ userId: account.userId }).from(account).where(eq(account.providerId, CREDENTIAL_PROVIDER_ID)),
    db
      .select({ userId: session.userId, lastActiveAt: max(session.updatedAt) })
      .from(session)
      .groupBy(session.userId),
    db
      .select({ userId: invitations.userId, expiresAt: invitations.expiresAt })
      .from(invitations)
      .where(and(isNull(invitations.usedAt), isNull(invitations.revokedAt))),
    db
      .select({ userId: userPermissions.userId, module: userPermissions.module, level: userPermissions.level })
      .from(userPermissions),
  ])
  const hasPassword = new Set(passwords.map((row) => row.userId))
  const lastActive = new Map(lastSessions.map((row) => [row.userId, row.lastActiveAt]))
  const inviteExpiry = new Map(openInvites.map((row) => [row.userId, row.expiresAt]))
  const now = new Date()

  return users.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    status: adminUserStatus(
      {
        deactivatedAt: row.deactivatedAt,
        hasPassword: hasPassword.has(row.id),
        inviteExpiresAt: inviteExpiry.get(row.id) ?? null,
      },
      now,
    ),
    lastActiveAt: lastActive.get(row.id)?.toISOString() ?? null,
    permissions: toPermissionMatrix(
      row.role,
      permissionRows.filter((permission) => permission.userId === row.id),
    ),
  }))
}

/** The stored matrix for a role: super admins get full access (they bypass it anyway), others are clamped. */
export function permissionsForRole(role: RolePreset, permissions: PermissionMatrix): PermissionMatrix {
  return isSuperAdmin(role) ? presetPermissions(role) : clampPermissions(permissions)
}

/** Replace a user's whole matrix. */
export async function savePermissions(executor: DbExecutor, userId: string, permissions: PermissionMatrix) {
  await executor.delete(userPermissions).where(eq(userPermissions.userId, userId))
  await executor
    .insert(userPermissions)
    .values(Object.values(AdminModule).map((module) => ({ userId, module, level: permissions[module] })))
}

export async function findUserById(executor: DbExecutor, userId: string) {
  const [row] = await executor
    .select({ id: user.id, name: user.name, email: user.email, role: user.role, deactivatedAt: user.deactivatedAt })
    .from(user)
    .where(eq(user.id, userId))
  return row ?? null
}

export async function findUserIdByEmail(executor: DbExecutor, email: string) {
  const [row] = await executor.select({ id: user.id }).from(user).where(eq(user.email, email))
  return row?.id ?? null
}

export async function hasPassword(executor: DbExecutor, userId: string): Promise<boolean> {
  const [row] = await executor
    .select({ id: account.id })
    .from(account)
    .where(and(eq(account.userId, userId), eq(account.providerId, CREDENTIAL_PROVIDER_ID)))
  return Boolean(row)
}

/** Active super admins other than `exceptUserId` — the panel always keeps at least one. */
export async function otherActiveSuperAdminCount(executor: DbExecutor, exceptUserId: string): Promise<number> {
  const rows = await executor
    .select({ id: user.id })
    .from(user)
    .innerJoin(account, and(eq(account.userId, user.id), eq(account.providerId, CREDENTIAL_PROVIDER_ID)))
    .where(and(eq(user.role, RolePreset.SuperAdmin), isNull(user.deactivatedAt), ne(user.id, exceptUserId)))
  return rows.length
}

/** True once a super admin has set a password (the set-up option then disappears for good, D-015). */
export async function hasActiveSuperAdmin(): Promise<boolean> {
  const [row] = await db
    .select({ id: user.id })
    .from(user)
    .innerJoin(account, and(eq(account.userId, user.id), eq(account.providerId, CREDENTIAL_PROVIDER_ID)))
    .where(and(eq(user.role, RolePreset.SuperAdmin), isNull(user.deactivatedAt)))
    .limit(1)
  return Boolean(row)
}

/** Sign the user out everywhere (deactivation, D-016). */
export async function revokeSessions(executor: DbExecutor, userId: string) {
  await executor.delete(session).where(eq(session.userId, userId))
}
