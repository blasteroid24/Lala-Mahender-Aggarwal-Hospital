import { pageTargets } from '@/constants/admin/visual-editor'
import { AccessLevel } from '@/enums/admin'
import type { WebsitePage } from '@/enums/website'
import type { EditorTargetItem, EditTargetConfig } from '@/types/admin/visual-editor'
import type { PermissionSubject } from '@/types/admin/permissions'
import type { EditMarks } from '@/types/edit'
import { hasAccess } from './permissions'

const canSee = (subject: PermissionSubject, config: EditTargetConfig) =>
  config.modules.some((module) => hasAccess(subject, module, AccessLevel.View))
const canChange = (subject: PermissionSubject, config: EditTargetConfig) =>
  config.modules.some((module) => hasAccess(subject, module, AccessLevel.Edit))

/** The parts of a page the user may open in the editor, top to bottom. Parts they can't see aren't offered. */
export function editorTargets(subject: PermissionSubject, page: WebsitePage): EditorTargetItem[] {
  return pageTargets(page)
    .filter((config) => canSee(subject, config))
    .map((config) => ({ key: config.key, label: config.label, canEdit: canChange(subject, config) }))
}

/** The same, as the preview's markers. */
export function editMarks(subject: PermissionSubject, page: WebsitePage): EditMarks {
  return Object.fromEntries(editorTargets(subject, page).map((item) => [item.key, { canEdit: item.canEdit }]))
}
