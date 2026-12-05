import 'server-only'
import { ACTIVITY_SUMMARIES } from '@/constants/admin/activity'
import { CONTENT_RESULTS, LIST_LABELS, PG_UNIQUE_VIOLATION, SETTING_LABELS } from '@/constants/admin/content'
import { ActivityAction } from '@/enums/admin'
import { ContentEntity, type SettingKey } from '@/enums/content'
import { mergeOrder } from '@/lib/drafts'
import { logActivity } from '@/server/admin/activity'
import type { ListEntity, ListValues } from '@/types/admin/content'
import type { Transaction } from '@/types/db'
import { LIST_CONFIG } from './lists'
import { countOtherActive, deleteRow, findRow, insertRow, listIds, setPositions, updateRow } from './repository'
import { SETTING_CONFIG, writeSetting } from './settings'
import { ensureBaseline, recordVersion } from './versions'

// The writes behind every content change — a direct save and Publish (stage 8) go through the same functions, so
// versions (D-008), the "keep one visible" rules and the activity log (D-017) are identical. Each runs inside the
// caller's transaction and returns a message when the change can't be made (the caller rolls back or reports it).

export const isUniqueViolation = (error: unknown): boolean =>
  typeof error === 'object' && error !== null && 'cause' in error
    ? isUniqueViolation(error.cause)
    : typeof error === 'object' && error !== null && 'code' in error && error.code === PG_UNIQUE_VIOLATION

type Problem = { error: string }
const problem = (error: string): Problem => ({ error })
export const isProblem = (value: unknown): value is Problem =>
  typeof value === 'object' && value !== null && 'error' in value

type ItemChange<E extends ListEntity> = { values?: ListValues[E]; isActive?: boolean }

/**
 * Creates or changes a list item. With `create`, a missing item is added at the end of the list (with `id` when
 * given — drafts pick a new item's id up front); otherwise a missing item is an error.
 */
export async function applyListItem<E extends ListEntity>(
  tx: Transaction,
  userId: string,
  entity: E,
  id: string | null,
  change: ItemChange<E>,
  { create = false }: { create?: boolean } = {},
): Promise<{ id: string } | Problem> {
  const config = LIST_CONFIG[entity]
  const label = LIST_LABELS[entity].one
  const existing = id ? await findRow(tx, entity, id) : null

  if (!existing) {
    if (!create || !change.values) return problem(CONTENT_RESULTS.notFound)
    const isActive = change.isActive ?? true
    const newId = await insertRow(tx, entity, config.toRow(change.values as never), {
      userId,
      isActive,
      ...(id ? { id } : {}),
    })
    await recordVersion(tx, { entity, entityId: newId, snapshot: { isActive, values: change.values }, userId })
    await logActivity(tx, {
      userId,
      scope: config.module,
      action: ActivityAction.Created,
      entityId: newId,
      summary: ACTIVITY_SUMMARIES.contentAdded(label, config.describe(change.values as never)),
    })
    return { id: newId }
  }

  const entityId = existing.id
  const before = config.toValues(existing as never) as ListValues[E]
  const values = change.values ?? before
  const isActive = change.isActive ?? existing.isActive
  const hiding = existing.isActive && !isActive
  if (hiding && (await countOtherActive(tx, entity, entityId)) < (config.minActive ?? 0)) {
    return problem(CONTENT_RESULTS.minActive(label))
  }
  await ensureBaseline(tx, {
    entity,
    entityId,
    snapshot: { isActive: existing.isActive, values: before },
    userId: existing.updatedBy,
  })
  await updateRow(tx, entity, entityId, change.values ? config.toRow(change.values as never) : {}, {
    userId,
    isActive,
  })
  await recordVersion(tx, { entity, entityId, snapshot: { isActive, values }, userId })
  const name = config.describe(values as never)
  if (change.values) {
    await logActivity(tx, {
      userId,
      scope: config.module,
      action: ActivityAction.Updated,
      entityId,
      summary: ACTIVITY_SUMMARIES.contentEdited(label, name),
    })
  }
  if (isActive !== existing.isActive) {
    await logActivity(tx, {
      userId,
      scope: config.module,
      action: ActivityAction.Updated,
      entityId,
      summary: isActive ? ACTIVITY_SUMMARIES.contentShown(label, name) : ACTIVITY_SUMMARIES.contentHidden(label, name),
    })
  }
  return { id: entityId }
}

/** Deletes a list item, keeping its last state in history so it can be brought back. Deleting something that is
 *  already gone is an error unless `allowMissing` (Publish: someone else deleted it first). */
export async function applyListDelete(
  tx: Transaction,
  userId: string,
  entity: ListEntity,
  id: string,
  { allowMissing = false }: { allowMissing?: boolean } = {},
): Promise<Problem | null> {
  const config = LIST_CONFIG[entity]
  const label = LIST_LABELS[entity].one
  const existing = await findRow(tx, entity, id)
  if (!existing) return allowMissing ? null : problem(CONTENT_RESULTS.notFound)
  if (existing.isActive && (await countOtherActive(tx, entity, id)) < (config.minActive ?? 0)) {
    return problem(CONTENT_RESULTS.minActive(label))
  }
  const values = config.toValues(existing as never)
  await recordVersion(tx, { entity, entityId: id, snapshot: { isActive: existing.isActive, values }, userId })
  await deleteRow(tx, entity, id)
  await logActivity(tx, {
    userId,
    scope: config.module,
    action: ActivityAction.Deleted,
    entityId: id,
    summary: ACTIVITY_SUMMARIES.contentDeleted(label, config.describe(values as never)),
  })
  return null
}

/**
 * Writes a list's order. `strict` (the reorder screen) refuses when the list changed meanwhile; otherwise (Publish)
 * ids that are gone are dropped and items added since go after the ordered ones.
 */
export async function applyReorder(
  tx: Transaction,
  userId: string,
  entity: ListEntity,
  ids: string[],
  { strict }: { strict: boolean },
): Promise<Problem | null> {
  const current = await listIds(tx, entity)
  const sameItems = current.length === ids.length && current.every((id) => ids.includes(id))
  if (strict && !sameItems) return problem(CONTENT_RESULTS.listChanged)
  await setPositions(tx, entity, strict ? ids : mergeOrder(ids, current), userId)
  await logActivity(tx, {
    userId,
    scope: LIST_CONFIG[entity].module,
    action: ActivityAction.Reordered,
    entityId: null,
    summary: ACTIVITY_SUMMARIES.contentReordered(LIST_LABELS[entity].many),
  })
  return null
}

/** Writes a setting (already validated, with derived fields filled in). `previous` becomes the baseline version. */
export async function applySetting(
  tx: Transaction,
  userId: string,
  key: SettingKey,
  value: unknown,
  previous: unknown,
  action: ActivityAction.Updated | ActivityAction.Restored = ActivityAction.Updated,
) {
  if (action === ActivityAction.Updated) {
    await ensureBaseline(tx, { entity: ContentEntity.Setting, entityId: key, snapshot: previous, userId: null })
  }
  await writeSetting(tx, key, value, userId)
  await recordVersion(tx, { entity: ContentEntity.Setting, entityId: key, snapshot: value, userId })
  await logActivity(tx, {
    userId,
    scope: SETTING_CONFIG[key].module,
    action,
    entityId: key,
    summary:
      action === ActivityAction.Restored
        ? ACTIVITY_SUMMARIES.settingRestored(SETTING_LABELS[key])
        : ACTIVITY_SUMMARIES.settingEdited(SETTING_LABELS[key]),
  })
}
