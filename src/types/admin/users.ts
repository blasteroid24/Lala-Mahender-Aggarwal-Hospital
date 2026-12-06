import type { AdminUserStatus, RolePreset } from '@/enums/admin'
import type { PermissionMatrix } from '@/types/admin/permissions'

export type AdminUser = {
  id: string
  name: string
  email: string
  role: RolePreset
  status: AdminUserStatus
  /** ISO date-time, `null` until the first sign-in. */
  lastActiveAt: string | null
  permissions: PermissionMatrix
}

/** What decides a user's status. */
export type AdminUserStatusInput = {
  deactivatedAt: Date | null
  hasPassword: boolean
  /** Expiry of the user's open invite link, if any. */
  inviteExpiresAt: Date | null
}

export type UsersTableProps = { users: AdminUser[]; currentUserId: string }

export type UserRowActionsProps = { user: AdminUser; isSelf: boolean }

export type UserPermissionsSummaryProps = { user: AdminUser }

export type InviteUserValues = { name: string; email: string; role: RolePreset; permissions: PermissionMatrix }

export type UserAccessValues = { role: RolePreset; permissions: PermissionMatrix }

export type EditUserAccessDialogProps = { user: AdminUser; open: boolean; onOpenChange: (open: boolean) => void }

export type PermissionGridProps = {
  role: RolePreset
  value: PermissionMatrix
  onChange: (value: PermissionMatrix) => void
  /** Prefix for the radio-group ids, so two grids on one page don't clash. */
  idPrefix: string
}

export type RoleSelectProps = {
  id: string
  value: RolePreset
  onChange: (role: RolePreset) => void
}
