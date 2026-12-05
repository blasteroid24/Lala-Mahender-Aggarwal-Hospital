import 'server-only'
import { eq } from 'drizzle-orm'
import { io } from 'next/cache'
import { headers } from 'next/headers'
import { forbidden, redirect, unauthorized } from 'next/navigation'
import { cache } from 'react'
import { db } from '@/db'
import { user, userPermissions } from '@/db/schema'
import { AdminRoute, RolePreset, type AccessLevel, type AdminModule } from '@/enums/admin'
import { hasAccess, isSuperAdmin, toPermissionMatrix } from '@/lib/permissions'
import { APP_ENV_POLICY } from '@/server/app-env'
import type { CurrentAdmin } from '@/types/admin/auth'
import { auth } from './auth'

/**
 * Data access layer for the admin panel (stage-4 "Enforcement"). Every admin page and every server action calls
 * one of the `require…` helpers — hiding UI is not security (D-013), and proxy.ts only redirects.
 */

/** The signed-in admin, or null. Deactivated users count as signed out. Cached for the length of one request. */
export const getCurrentAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  const requestHeaders = await headers()
  // Session checks read the clock (expiry): mark them request-time I/O so Cache Components never prerenders them
  await io()
  const session = await auth.api.getSession({ headers: requestHeaders })
  if (!session) return null
  const [row] = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      twoFactorEnabled: user.twoFactorEnabled,
      deactivatedAt: user.deactivatedAt,
    })
    .from(user)
    .where(eq(user.id, session.user.id))
  if (!row || row.deactivatedAt) return null
  const rows = await db
    .select({ module: userPermissions.module, level: userPermissions.level })
    .from(userPermissions)
    .where(eq(userPermissions.userId, row.id))
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    twoFactorEnabled: Boolean(row.twoFactorEnabled),
    permissions: toPermissionMatrix(row.role, rows),
  }
})

/** D-032: super admins must enrol 2FA before using the panel (not enforced with APP_ENV=development, D-044). */
export function needsTwoFactorSetup(admin: Pick<CurrentAdmin, 'role' | 'twoFactorEnabled'>): boolean {
  return APP_ENV_POLICY.requireSuperAdminTwoFactor && admin.role === RolePreset.SuperAdmin && !admin.twoFactorEnabled
}

// ——— Pages: redirect to sign-in, or render the 403 screen ———

/** Signed in, without the 2FA-enrolment gate — only for the enrolment page itself. */
export async function requireSignedIn(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin()
  if (!admin) redirect(AdminRoute.Login)
  return admin
}

export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await requireSignedIn()
  if (needsTwoFactorSetup(admin)) redirect(AdminRoute.TwoFactorSetup)
  return admin
}

export async function requirePermission(module: AdminModule, level: AccessLevel): Promise<CurrentAdmin> {
  const admin = await requireAdmin()
  if (!hasAccess(admin, module, level)) forbidden()
  return admin
}

/** User management is super-admin only (D-034). */
export async function requireSuperAdmin(): Promise<CurrentAdmin> {
  const admin = await requireAdmin()
  if (!isSuperAdmin(admin.role)) forbidden()
  return admin
}

// ——— Server actions: 401 / 403, never a redirect (they can be called without the UI) ———

export async function requireActionAdmin(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin()
  if (!admin) unauthorized()
  if (needsTwoFactorSetup(admin)) forbidden()
  return admin
}

export async function requireActionPermission(module: AdminModule, level: AccessLevel): Promise<CurrentAdmin> {
  const admin = await requireActionAdmin()
  if (!hasAccess(admin, module, level)) forbidden()
  return admin
}

export async function requireActionSuperAdmin(): Promise<CurrentAdmin> {
  const admin = await requireActionAdmin()
  if (!isSuperAdmin(admin.role)) forbidden()
  return admin
}
