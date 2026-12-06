import { describe, expect, it } from 'vitest'
import { CONTENT_MODULES } from '@/constants/admin/permissions'
import { AccessLevel, AdminModule, RolePreset } from '@/enums/admin'
import { clampPermissions, editableModules, hasAccess, presetPermissions, toPermissionMatrix } from './permissions'

const subject = (role: RolePreset, permissions = presetPermissions(role)) => ({ role, permissions })

describe('role presets', () => {
  it('lets admins edit every content section and the media library, and view the activity log', () => {
    const admin = subject(RolePreset.Admin)
    for (const section of CONTENT_MODULES) expect(hasAccess(admin, section, AccessLevel.Edit)).toBe(true)
    expect(hasAccess(admin, AdminModule.Media, AccessLevel.Edit)).toBe(true)
    expect(hasAccess(admin, AdminModule.ActivityLog, AccessLevel.View)).toBe(true)
    expect(hasAccess(admin, AdminModule.ActivityLog, AccessLevel.Edit)).toBe(false)
  })

  it('starts editors on view-only content, editable media and no activity log', () => {
    const editor = subject(RolePreset.Editor)
    for (const section of CONTENT_MODULES) {
      expect(hasAccess(editor, section, AccessLevel.View)).toBe(true)
      expect(hasAccess(editor, section, AccessLevel.Edit)).toBe(false)
    }
    expect(hasAccess(editor, AdminModule.Media, AccessLevel.Edit)).toBe(true)
    expect(hasAccess(editor, AdminModule.ActivityLog, AccessLevel.View)).toBe(false)
  })

  it('gives viewers read-only access and no activity log', () => {
    const viewer = subject(RolePreset.Viewer)
    for (const section of [...CONTENT_MODULES, AdminModule.Media]) {
      expect(hasAccess(viewer, section, AccessLevel.View)).toBe(true)
      expect(hasAccess(viewer, section, AccessLevel.Edit)).toBe(false)
    }
    expect(hasAccess(viewer, AdminModule.ActivityLog, AccessLevel.View)).toBe(false)
  })

  it('lets everyone see the overview', () => {
    for (const role of Object.values(RolePreset)) {
      expect(hasAccess(subject(role), AdminModule.Overview, AccessLevel.View)).toBe(true)
    }
  })

  it('returns a copy, so changing it never changes the preset', () => {
    presetPermissions(RolePreset.Viewer)[AdminModule.Faqs] = AccessLevel.Edit
    expect(presetPermissions(RolePreset.Viewer)[AdminModule.Faqs]).toBe(AccessLevel.View)
  })
})

describe('hasAccess', () => {
  it('lets super admins through every check, whatever their stored matrix says', () => {
    const permissions = Object.fromEntries(Object.values(AdminModule).map((m) => [m, AccessLevel.None]))
    const superAdmin = subject(RolePreset.SuperAdmin, permissions as ReturnType<typeof presetPermissions>)
    for (const section of Object.values(AdminModule)) {
      expect(hasAccess(superAdmin, section, AccessLevel.Edit)).toBe(true)
    }
  })

  it('treats edit as including view, and none as nothing', () => {
    const permissions = presetPermissions(RolePreset.Editor)
    permissions[AdminModule.Faqs] = AccessLevel.Edit
    permissions[AdminModule.Branding] = AccessLevel.None
    const editor = subject(RolePreset.Editor, permissions)
    expect(hasAccess(editor, AdminModule.Faqs, AccessLevel.View)).toBe(true)
    expect(hasAccess(editor, AdminModule.Faqs, AccessLevel.Edit)).toBe(true)
    expect(hasAccess(editor, AdminModule.Branding, AccessLevel.View)).toBe(false)
  })

  it('treats a None requirement as always met', () => {
    expect(hasAccess(subject(RolePreset.Viewer), AdminModule.Faqs, AccessLevel.None)).toBe(true)
  })
})

describe('toPermissionMatrix', () => {
  it('fills modules without a stored row from the role preset', () => {
    const result = toPermissionMatrix(RolePreset.Editor, [{ module: AdminModule.Faqs, level: AccessLevel.Edit }])
    expect(result[AdminModule.Faqs]).toBe(AccessLevel.Edit)
    expect(result[AdminModule.Branding]).toBe(AccessLevel.View)
    expect(editableModules(result)).toEqual([AdminModule.Faqs, AdminModule.Media])
  })

  it('clamps levels a module does not offer', () => {
    const result = clampPermissions({
      ...presetPermissions(RolePreset.Viewer),
      [AdminModule.ActivityLog]: AccessLevel.Edit,
      [AdminModule.Overview]: AccessLevel.None,
    })
    expect(result[AdminModule.ActivityLog]).toBe(AccessLevel.None)
    expect(result[AdminModule.Overview]).toBe(AccessLevel.View)
  })
})
