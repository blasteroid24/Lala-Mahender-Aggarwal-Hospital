'use server'

import 'server-only'
import { refresh } from 'next/cache'
import { z } from 'zod'
import { ACTIVITY_SUMMARIES } from '@/constants/admin/activity'
import { ACTION_MESSAGES } from '@/constants/admin/auth'
import { CONTENT_RESULTS, LIST_LABELS, PG_UNIQUE_VIOLATION, SETTING_LABELS } from '@/constants/admin/content'
import { db } from '@/db'
import { AccessLevel, ActionStatus, ActivityAction } from '@/enums/admin'
import { CacheTag } from '@/enums/cache'
import { ContentEntity, SettingKey } from '@/enums/content'
import { settingSchemas } from '@/schemas/settings'
import { logActivity } from '@/server/admin/activity'
import { LIST_CONFIG } from '@/server/admin/content/lists'
import {
  countOtherActive,
  deleteRow,
  findRow,
  insertRow,
  listIds,
  setPositions,
  updateRow,
} from '@/server/admin/content/repository'
import { SETTING_CONFIG, settingImageIds, withDerivedFields, writeSetting } from '@/server/admin/content/settings'
import { ensureBaseline, findVersion, listVersions, recordVersion } from '@/server/admin/content/versions'
import { imagesAreLive } from '@/server/admin/media'
import { requireActionAdmin, requireActionPermission } from '@/server/auth/session'
import { readSetting } from '@/server/content/settings'
import { revalidateContent } from '@/server/content/revalidate'
import type { ActionResult } from '@/types/admin/actions'
import type {
  ListEntity,
  ListItemRef,
  ListSnapshot,
  ReorderListInput,
  SaveListItemInput,
  SaveSettingInput,
  ToggleListItemInput,
  VersionEntry,
  VersionsQuery,
} from '@/types/admin/content'
import type { SettingValue } from '@/types/settings'

// Every action re-checks the user's access to the section on the server (D-013), writes the change, a version
// snapshot (D-008) and an activity-log entry in one transaction, then refreshes the public pages that show it.

const isListEntity = (entity: ContentEntity): entity is ListEntity => entity !== ContentEntity.Setting
const listEntitySchema = z
  .enum(ContentEntity)
  .refine(isListEntity)
  .transform((entity) => entity as ListEntity)
const refSchema = z.object({ entity: listEntitySchema, id: z.uuid() })
const saveSchema = z.object({ entity: listEntitySchema, id: z.uuid().nullable(), values: z.unknown() })
const toggleSchema = refSchema.extend({ isActive: z.boolean() })
const reorderSchema = z.object({ entity: listEntitySchema, ids: z.array(z.uuid()) })
const settingSchema = z.object({ key: z.enum(SettingKey), value: z.unknown() })
const versionsSchema = z.object({ entity: z.enum(ContentEntity), entityId: z.string().min(1) })
const versionIdSchema = z.object({ id: z.uuid() })

const ok = (message: string, viewHref?: string): ActionResult => ({ status: ActionStatus.Success, message, viewHref })
const failure = (message: string): ActionResult => ({ status: ActionStatus.Error, message })
const invalid = (error: z.ZodError): ActionResult => ({
  status: ActionStatus.Invalid,
  message: error.issues[0]?.message ?? ACTION_MESSAGES.failed,
})

const isUniqueViolation = (error: unknown): boolean =>
  typeof error === 'object' && error !== null && 'cause' in error
    ? isUniqueViolation(error.cause)
    : typeof error === 'object' && error !== null && 'code' in error && error.code === PG_UNIQUE_VIOLATION

/** Image ids among a list item's values (`imageId`). */
const listImageIds = (values: object) =>
  'imageId' in values && (typeof values.imageId === 'string' || values.imageId === null) ? [values.imageId] : []

function done<E extends ListEntity>(entity: E, message: string, values?: ListSnapshot<E>['values']) {
  revalidateContent(...LIST_CONFIG[entity].tags)
  refresh()
  return ok(message, values ? LIST_CONFIG[entity].viewHref(values) : undefined)
}

// ——— Lists ———

export async function saveListItem(input: SaveListItemInput): Promise<ActionResult> {
  const parsedInput = saveSchema.safeParse(input)
  if (!parsedInput.success) return failure(ACTION_MESSAGES.failed)
  const { entity, id } = parsedInput.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  const parsed = config.schema.safeParse(parsedInput.data.values)
  if (!parsed.success) return invalid(parsed.error)
  const values = parsed.data
  if (!(await imagesAreLive(db, listImageIds(values)))) return failure(CONTENT_RESULTS.imageMissing)
  const label = LIST_LABELS[entity].one
  const name = config.describe(values as never)

  try {
    const savedId = await db.transaction(async (tx) => {
      const row = config.toRow(values as never)
      let entityId = id
      if (entityId) {
        const existing = await findRow(tx, entity, entityId)
        if (!existing) return null
        await ensureBaseline(tx, {
          entity,
          entityId,
          snapshot: { isActive: existing.isActive, values: config.toValues(existing as never) },
          userId: existing.updatedBy,
        })
        await updateRow(tx, entity, entityId, row, { userId: admin.id })
        await recordVersion(tx, {
          entity,
          entityId,
          snapshot: { isActive: existing.isActive, values },
          userId: admin.id,
        })
      } else {
        entityId = await insertRow(tx, entity, row, { userId: admin.id, isActive: true })
        await recordVersion(tx, { entity, entityId, snapshot: { isActive: true, values }, userId: admin.id })
      }
      await logActivity(tx, {
        userId: admin.id,
        scope: config.module,
        action: id ? ActivityAction.Updated : ActivityAction.Created,
        entityId,
        summary: id ? ACTIVITY_SUMMARIES.contentEdited(label, name) : ACTIVITY_SUMMARIES.contentAdded(label, name),
      })
      return entityId
    })
    if (!savedId) return failure(CONTENT_RESULTS.notFound)
  } catch (error) {
    if (isUniqueViolation(error)) return failure(CONTENT_RESULTS.slugTaken)
    throw error
  }
  return done(entity, id ? CONTENT_RESULTS.saved : CONTENT_RESULTS.added(label), values as never)
}

export async function setListItemActive(input: ToggleListItemInput): Promise<ActionResult> {
  const parsed = toggleSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const { entity, id, isActive } = parsed.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  const label = LIST_LABELS[entity].one

  const result = await db.transaction(async (tx) => {
    const existing = await findRow(tx, entity, id)
    if (!existing) return CONTENT_RESULTS.notFound
    const minActive = config.minActive ?? 0
    if (!isActive && (await countOtherActive(tx, entity, id)) < minActive) return CONTENT_RESULTS.minActive(label)
    const values = config.toValues(existing as never)
    await ensureBaseline(tx, {
      entity,
      entityId: id,
      snapshot: { isActive: existing.isActive, values },
      userId: existing.updatedBy,
    })
    await updateRow(tx, entity, id, {}, { userId: admin.id, isActive })
    await recordVersion(tx, { entity, entityId: id, snapshot: { isActive, values }, userId: admin.id })
    const name = config.describe(values as never)
    await logActivity(tx, {
      userId: admin.id,
      scope: config.module,
      action: ActivityAction.Updated,
      entityId: id,
      summary: isActive ? ACTIVITY_SUMMARIES.contentShown(label, name) : ACTIVITY_SUMMARIES.contentHidden(label, name),
    })
    return null
  })
  if (result) return failure(result)
  return done(entity, isActive ? CONTENT_RESULTS.shown(label) : CONTENT_RESULTS.hidden(label))
}

export async function deleteListItem(input: ListItemRef): Promise<ActionResult> {
  const parsed = refSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const { entity, id } = parsed.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  const label = LIST_LABELS[entity].one

  const result = await db.transaction(async (tx) => {
    const existing = await findRow(tx, entity, id)
    if (!existing) return CONTENT_RESULTS.notFound
    const minActive = config.minActive ?? 0
    if (existing.isActive && (await countOtherActive(tx, entity, id)) < minActive) {
      return CONTENT_RESULTS.minActive(label)
    }
    const values = config.toValues(existing as never)
    // Keep the last state in history, so a deleted item can be brought back
    await recordVersion(tx, {
      entity,
      entityId: id,
      snapshot: { isActive: existing.isActive, values },
      userId: admin.id,
    })
    await deleteRow(tx, entity, id)
    await logActivity(tx, {
      userId: admin.id,
      scope: config.module,
      action: ActivityAction.Deleted,
      entityId: id,
      summary: ACTIVITY_SUMMARIES.contentDeleted(label, config.describe(values as never)),
    })
    return null
  })
  if (result) return failure(result)
  return done(entity, CONTENT_RESULTS.deleted(label))
}

export async function reorderList(input: ReorderListInput): Promise<ActionResult> {
  const parsed = reorderSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const { entity, ids } = parsed.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)

  const result = await db.transaction(async (tx) => {
    const current = await listIds(tx, entity)
    const sameItems = current.length === ids.length && current.every((id) => ids.includes(id))
    if (!sameItems) return CONTENT_RESULTS.listChanged
    await setPositions(tx, entity, ids, admin.id)
    await logActivity(tx, {
      userId: admin.id,
      scope: config.module,
      action: ActivityAction.Reordered,
      entityId: null,
      summary: ACTIVITY_SUMMARIES.contentReordered(LIST_LABELS[entity].many),
    })
    return null
  })
  if (result) return failure(result)
  return done(entity, CONTENT_RESULTS.reordered)
}

// ——— Settings ———

export async function saveSetting(input: SaveSettingInput): Promise<ActionResult> {
  const parsedInput = settingSchema.safeParse(input)
  if (!parsedInput.success) return failure(ACTION_MESSAGES.failed)
  const { key } = parsedInput.data
  const config = SETTING_CONFIG[key]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  const parsed = settingSchemas[key].safeParse(parsedInput.data.value)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await imagesAreLive(db, settingImageIds(parsed.data)))) return failure(CONTENT_RESULTS.imageMissing)

  const previous = await readSetting(key)
  const value = await withDerivedFields(key, parsed.data as SettingValue<typeof key>, previous)
  await db.transaction(async (tx) => {
    await ensureBaseline(tx, { entity: ContentEntity.Setting, entityId: key, snapshot: previous, userId: null })
    await writeSetting(tx, key, value, admin.id)
    await recordVersion(tx, { entity: ContentEntity.Setting, entityId: key, snapshot: value, userId: admin.id })
    await logActivity(tx, {
      userId: admin.id,
      scope: config.module,
      action: ActivityAction.Updated,
      entityId: key,
      summary: ACTIVITY_SUMMARIES.settingEdited(SETTING_LABELS[key]),
    })
  })
  revalidateContent(CacheTag.Settings)
  refresh()
  return ok(CONTENT_RESULTS.saved, config.viewHref)
}

// ——— History ———

/** Who may see an item's history: anyone who can view its section. */
function moduleOf(entity: ContentEntity, entityId: string) {
  if (entity !== ContentEntity.Setting) return LIST_CONFIG[entity].module
  const key = z.enum(SettingKey).parse(entityId)
  return SETTING_CONFIG[key].module
}

export async function getVersions(input: VersionsQuery): Promise<VersionEntry[]> {
  const { entity, entityId } = versionsSchema.parse(input)
  await requireActionPermission(moduleOf(entity, entityId), AccessLevel.View)
  return listVersions(entity, entityId)
}

export async function restoreVersion(input: { id: string }): Promise<ActionResult> {
  // Signed in before anything is looked up; the section's own permission is checked once it's known
  await requireActionAdmin()
  const parsed = versionIdSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const version = await findVersion(parsed.data.id)
  if (!version) return failure(CONTENT_RESULTS.notFound)
  const section = moduleOf(version.entity, version.entityId)
  const admin = await requireActionPermission(section, AccessLevel.Edit)

  if (version.entity === ContentEntity.Setting) {
    const key = z.enum(SettingKey).parse(version.entityId)
    const value = settingSchemas[key].safeParse(version.snapshot)
    if (!value.success) return invalid(value.error)
    if (!(await imagesAreLive(db, settingImageIds(value.data)))) return failure(CONTENT_RESULTS.imageMissing)
    await db.transaction(async (tx) => {
      await writeSetting(tx, key, value.data, admin.id)
      await recordVersion(tx, { entity: version.entity, entityId: key, snapshot: value.data, userId: admin.id })
      await logActivity(tx, {
        userId: admin.id,
        scope: section,
        action: ActivityAction.Restored,
        entityId: key,
        summary: ACTIVITY_SUMMARIES.settingRestored(SETTING_LABELS[key]),
      })
    })
    revalidateContent(CacheTag.Settings)
    refresh()
    return ok(CONTENT_RESULTS.restored, SETTING_CONFIG[key].viewHref)
  }

  const entity = version.entity
  const config = LIST_CONFIG[entity]
  const snapshot = z.object({ isActive: z.boolean(), values: config.schema }).safeParse(version.snapshot)
  if (!snapshot.success) return invalid(snapshot.error)
  const { isActive, values } = snapshot.data
  if (!(await imagesAreLive(db, listImageIds(values)))) return failure(CONTENT_RESULTS.imageMissing)
  const name = config.describe(values as never)

  try {
    await db.transaction(async (tx) => {
      const row = config.toRow(values as never)
      const existing = await findRow(tx, entity, version.entityId)
      // A deleted item comes back with its old id, at the end of the list
      if (existing) await updateRow(tx, entity, version.entityId, row, { userId: admin.id, isActive })
      else await insertRow(tx, entity, row, { userId: admin.id, isActive, id: version.entityId })
      await recordVersion(tx, { entity, entityId: version.entityId, snapshot: { isActive, values }, userId: admin.id })
      await logActivity(tx, {
        userId: admin.id,
        scope: section,
        action: ActivityAction.Restored,
        entityId: version.entityId,
        summary: ACTIVITY_SUMMARIES.contentRestored(LIST_LABELS[entity].one, name),
      })
    })
  } catch (error) {
    if (isUniqueViolation(error)) return failure(CONTENT_RESULTS.slugTaken)
    throw error
  }
  return done(entity, CONTENT_RESULTS.restored, values as never)
}
