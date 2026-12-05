import type { AccessLevel, ActivityArea, AdminModule, RolePreset } from '@/enums/admin'

/** Access level for every module — one per row of `user_permissions`. */
export type PermissionMatrix = Record<AdminModule, AccessLevel>

/** What a permission check needs to know about the user. */
export type PermissionSubject = { role: RolePreset; permissions: PermissionMatrix }

/** A content module or another area of the panel — what an activity-log entry is about. */
export type ActivityScope = AdminModule | ActivityArea

/** What the user may do with one module's screens and cards. */
export type ModuleAccess = { canView: boolean; canEdit: boolean }
