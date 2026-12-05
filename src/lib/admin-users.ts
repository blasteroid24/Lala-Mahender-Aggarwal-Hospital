import { AdminUserStatus } from '@/enums/admin'
import type { AdminUserStatusInput } from '@/types/admin/users'

/** Deactivated wins; then a password means active; otherwise it depends on whether the invite link still works. */
export function adminUserStatus(input: AdminUserStatusInput, now: Date): AdminUserStatus {
  if (input.deactivatedAt) return AdminUserStatus.Deactivated
  if (input.hasPassword) return AdminUserStatus.Active
  if (input.inviteExpiresAt && input.inviteExpiresAt > now) return AdminUserStatus.Invited
  return AdminUserStatus.InviteExpired
}
