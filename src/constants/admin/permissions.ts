import { AccessLevel, AdminModule, RolePreset } from '@/enums/admin'
import type { PermissionMatrix } from '@/types/admin/permissions'

/** none < view < edit: a check for View passes with Edit. */
export const ACCESS_LEVEL_RANK: Record<AccessLevel, number> = {
  [AccessLevel.None]: 0,
  [AccessLevel.View]: 1,
  [AccessLevel.Edit]: 2,
}

export const ACCESS_LEVEL_LABELS: Record<AccessLevel, string> = {
  [AccessLevel.None]: 'No access',
  [AccessLevel.View]: 'View',
  [AccessLevel.Edit]: 'Edit',
}

/** The website's content sections — what an Editor is given Edit on, one by one. */
export const CONTENT_MODULES: readonly AdminModule[] = [
  AdminModule.Branding,
  AdminModule.Contact,
  AdminModule.HeroSlider,
  AdminModule.HomeSections,
  AdminModule.Specialities,
  AdminModule.Testimonials,
  AdminModule.Faqs,
  AdminModule.AboutPage,
]

const ALL_LEVELS: readonly AccessLevel[] = [AccessLevel.None, AccessLevel.View, AccessLevel.Edit]

/** Levels that make sense per module: everyone sees the home screen; the activity log is read-only. */
export const MODULE_ACCESS_OPTIONS: Record<AdminModule, readonly AccessLevel[]> = {
  ...(Object.fromEntries(Object.values(AdminModule).map((module) => [module, ALL_LEVELS])) as Record<
    AdminModule,
    readonly AccessLevel[]
  >),
  [AdminModule.Overview]: [AccessLevel.View],
  [AdminModule.ActivityLog]: [AccessLevel.None, AccessLevel.View],
}

function matrix(content: AccessLevel, media: AccessLevel, activityLog: AccessLevel): PermissionMatrix {
  const contentLevels = Object.fromEntries(CONTENT_MODULES.map((module) => [module, content]))
  return {
    ...(contentLevels as Record<AdminModule, AccessLevel>),
    [AdminModule.Overview]: AccessLevel.View,
    [AdminModule.Media]: media,
    [AdminModule.ActivityLog]: activityLog,
  }
}

/** Starting permissions per role (stage-4 plan). Editors start on View and get Edit per section in the invite
 *  dialog. Super admins bypass the matrix; theirs is stored as full access for completeness. */
export const ROLE_PRESET_PERMISSIONS: Record<RolePreset, PermissionMatrix> = {
  [RolePreset.SuperAdmin]: matrix(AccessLevel.Edit, AccessLevel.Edit, AccessLevel.View),
  [RolePreset.Admin]: matrix(AccessLevel.Edit, AccessLevel.Edit, AccessLevel.View),
  [RolePreset.Editor]: matrix(AccessLevel.View, AccessLevel.Edit, AccessLevel.None),
  [RolePreset.Viewer]: matrix(AccessLevel.View, AccessLevel.View, AccessLevel.None),
}
