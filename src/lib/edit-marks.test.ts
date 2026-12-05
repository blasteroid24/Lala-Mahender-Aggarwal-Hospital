import { describe, expect, it } from 'vitest'
import { LEGACY_ADMIN_REDIRECTS, editorHref } from '@/constants/admin/editor-routes'
import { EDIT_TARGETS } from '@/constants/admin/visual-editor'
import { AccessLevel, AdminModule, RolePreset } from '@/enums/admin'
import { EditTarget } from '@/enums/edit-target'
import { WebsitePage } from '@/enums/website'
import { editMarks, editorTargets } from './edit-marks'
import { presetPermissions } from './permissions'

const subject = (role: RolePreset, permissions = presetPermissions(role)) => ({ role, permissions })

describe('visual editor access', () => {
  it('offers every part of the homepage to an admin, all editable, header first and footer last', () => {
    const targets = editorTargets(subject(RolePreset.Admin), WebsitePage.Home)
    expect(targets[0]?.key).toBe(EditTarget.Header)
    expect(targets.at(-1)?.key).toBe(EditTarget.Footer)
    expect(targets.every((target) => target.canEdit)).toBe(true)
    expect(targets.some((target) => target.key === EditTarget.AboutIntro)).toBe(false)
  })

  it('shows a viewer every part as view only', () => {
    const marks = editMarks(subject(RolePreset.Viewer), WebsitePage.About)
    expect(Object.keys(marks)).toContain(EditTarget.AboutIntro)
    expect(Object.values(marks).every((mark) => !mark.canEdit)).toBe(true)
  })

  it('hides parts the user can’t see, and marks the rest by their own section', () => {
    const permissions = { ...presetPermissions(RolePreset.Viewer), [AdminModule.Faqs]: AccessLevel.Edit }
    permissions[AdminModule.HeroSlider] = AccessLevel.None
    const targets = editorTargets(subject(RolePreset.Editor, permissions), WebsitePage.Home)
    expect(targets.find((target) => target.key === EditTarget.HomeBanner)).toBeUndefined()
    expect(targets.find((target) => target.key === EditTarget.HomeFaq)?.canEdit).toBe(true)
    expect(targets.find((target) => target.key === EditTarget.HomeNumbers)?.canEdit).toBe(false)
  })
})

describe('old admin links', () => {
  it('send each removed section screen to a real part of the editor', () => {
    const keys = new Set(EDIT_TARGETS.map((target) => target.key))
    for (const { destination } of LEGACY_ADMIN_REDIRECTS) {
      const target = new URL(destination, 'http://x').searchParams.get('target')
      if (target) expect(keys.has(target as EditTarget)).toBe(true)
    }
    expect(LEGACY_ADMIN_REDIRECTS).toContainEqual({
      source: '/admin/pages/home/faqs',
      destination: editorHref(WebsitePage.Home, EditTarget.HomeFaq),
    })
  })
})
