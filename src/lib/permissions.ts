import { ACCESS_LEVEL_RANK, MODULE_ACCESS_OPTIONS, ROLE_PRESET_PERMISSIONS } from '@/constants/admin/permissions'
import { AccessLevel, AdminModule, RolePreset } from '@/enums/admin'
import type { ModuleAccess, PermissionMatrix, PermissionSubject } from '@/types/admin/permissions'

/** Super admins bypass every module check and are the only ones who manage users (D-013, D-034). */
export function isSuperAdmin(role: RolePreset): boolean {
  return role === RolePreset.SuperAdmin
}

/** Whether the user has at least `level` on `module`. */
export function hasAccess(subject: PermissionSubject, module: AdminModule, level: AccessLevel): boolean {
  if (isSuperAdmin(subject.role)) return true
  return ACCESS_LEVEL_RANK[subject.permissions[module]] >= ACCESS_LEVEL_RANK[level]
}

/** A copy of the role's starting matrix. */
export function presetPermissions(role: RolePreset): PermissionMatrix {
  return { ...ROLE_PRESET_PERMISSIONS[role] }
}

/** Turns stored rows into a full matrix: a missing module falls back to the role's preset, a level the module
 *  doesn't offer falls back to its lowest option. */
export function toPermissionMatrix(
  role: RolePreset,
  rows: readonly { module: AdminModule; level: AccessLevel }[],
): PermissionMatrix {
  const result = presetPermissions(role)
  for (const row of rows) result[row.module] = row.level
  return clampPermissions(result)
}

/** Keeps every module within the levels it offers (e.g. the activity log can't be "Edit"). */
export function clampPermissions(permissions: PermissionMatrix): PermissionMatrix {
  const result = { ...permissions }
  for (const section of Object.values(AdminModule)) {
    const options = MODULE_ACCESS_OPTIONS[section]
    if (!options.includes(result[section])) result[section] = options[0] ?? AccessLevel.None
  }
  return result
}

/** Modules with Edit access, in enum order. */
export function editableModules(permissions: PermissionMatrix): AdminModule[] {
  return Object.values(AdminModule).filter((module) => permissions[module] === AccessLevel.Edit)
}

/** View / Edit on one module, for showing a card and enabling its Save. */
export function moduleAccess(subject: PermissionSubject, module: AdminModule): ModuleAccess {
  return {
    canView: hasAccess(subject, module, AccessLevel.View),
    canEdit: hasAccess(subject, module, AccessLevel.Edit),
  }
}
