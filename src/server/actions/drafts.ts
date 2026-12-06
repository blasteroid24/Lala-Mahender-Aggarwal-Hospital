'use server'

import 'server-only'
import { randomUUID } from 'node:crypto'
import { refresh } from 'next/cache'
import { z } from 'zod'
import { ACTION_MESSAGES } from '@/constants/admin/auth'
import { CONTENT_RESULTS, LIST_LABELS, SETTING_LABELS } from '@/constants/admin/content'
import { DRAFT_RESULTS, LIST_ENTITY_ID } from '@/constants/admin/drafts'
import { db } from '@/db'
import { AccessLevel, ActionStatus } from '@/enums/admin'
import { CacheTag } from '@/enums/cache'
import { ContentEntity, DraftOp, SettingKey } from '@/enums/content'
import { RateLimitScope } from '@/enums/rate-limit'
import { hasAccess } from '@/lib/permissions'
import { hasConflict, itemDraftIsNoop, publishOrder, sameJson } from '@/lib/drafts'
import { settingSchemas } from '@/schemas/settings'
import {
  applyListDelete,
  applyListItem,
  applyReorder,
  applySetting,
  isProblem,
  isUniqueViolation,
} from '@/server/admin/content/apply'
import {
  type DraftRow,
  findDraft,
  findDraftById,
  listDraftRows,
  loadListWithDrafts,
  putDraft,
  removeDrafts,
} from '@/server/admin/content/drafts'
import { LIST_CONFIG } from '@/server/admin/content/lists'
import { loadListItems } from '@/server/admin/content/load'
import { findRow } from '@/server/admin/content/repository'
import { findVersion } from '@/server/admin/content/versions'
import { listImageIds, SETTING_CONFIG, settingImageIds, withDerivedFields } from '@/server/admin/content/settings'
import { imagesAreLive } from '@/server/admin/media'
import { requireActionAdmin, requireActionPermission } from '@/server/auth/session'
import { readSetting } from '@/server/content/settings'
import { revalidateContent } from '@/server/content/revalidate'
import { withinRateLimit } from '@/server/rate-limit'
import type { ActionResult } from '@/types/admin/actions'
import type { CurrentAdmin } from '@/types/admin/auth'
import type {
  ListEntity,
  ListItemRef,
  ListSnapshot,
  ReorderListInput,
  ToggleListItemInput,
} from '@/types/admin/content'
import type {
  DraftActionResult,
  DraftEntry,
  ListItemDraftPayload,
  PublishDraftsInput,
  PublishResult,
  SaveListDraftInput,
} from '@/types/admin/drafts'
import type { Transaction } from '@/types/db'
import type { SettingValue } from '@/types/settings'

// Website changes saved as drafts (stage 8, D-050). Drafts are shared by every admin; saving or discarding one needs
// Edit on its section, and so does publishing it. Publish writes through the same functions as a direct save
// (src/server/admin/content/apply.ts), all in one transaction, then refreshes the public pages.

const listEntitySchema = z
  .enum(ContentEntity)
  .refine((entity) => entity !== ContentEntity.Setting)
  .transform((entity) => entity as ListEntity)
const saveSchema = z.object({ entity: listEntitySchema, id: z.uuid().nullable(), values: z.unknown() })
const refSchema = z.object({ entity: listEntitySchema, id: z.uuid() })
const toggleSchema = refSchema.extend({ isActive: z.boolean() })
const reorderSchema = z.object({ entity: listEntitySchema, ids: z.array(z.uuid()) })
const settingSchema = z.object({ key: z.enum(SettingKey), value: z.unknown() })
const idSchema = z.object({ id: z.uuid() })
const publishSchema = z.object({ ids: z.array(z.uuid()).optional(), force: z.array(z.uuid()).optional() })
const itemPayloadSchema = z.object({ values: z.unknown().optional(), isActive: z.boolean().optional() })
const reorderPayloadSchema = z.object({ ids: z.array(z.uuid()) })

const ok = (message: string, entityId?: string): DraftActionResult => ({
  status: ActionStatus.Success,
  message,
  entityId,
})
const failure = (message: string): ActionResult => ({ status: ActionStatus.Error, message })
const invalid = (error: z.ZodError): ActionResult => ({
  status: ActionStatus.Invalid,
  message: error.issues[0]?.message ?? ACTION_MESSAGES.failed,
})
const tooMany = () => failure(ACTION_MESSAGES.tooMany)
const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

const draftAllowed = (admin: CurrentAdmin) => withinRateLimit(RateLimitScope.ContentDraft, admin.id)

/** A list item as it is live now, as drafts store it (`base`) — null when there's no such item. */
async function liveItem(entity: ListEntity, id: string): Promise<ListSnapshot<ListEntity> | null> {
  const row = await findRow(db, entity, id)
  return row ? { isActive: row.isActive, values: LIST_CONFIG[entity].toValues(row as never) } : null
}

const itemPayload = (draft: DraftRow | null): ListItemDraftPayload =>
  draft?.op === DraftOp.Save ? (draft.payload as ListItemDraftPayload) : {}

/** Saves the item's draft, or drops it when the change leaves the item exactly as it is live. */
async function storeItemDraft(
  admin: CurrentAdmin,
  entity: ListEntity,
  entityId: string,
  payload: ListItemDraftPayload,
  live: ListSnapshot<ListEntity> | null,
  draft: DraftRow | null,
): Promise<boolean> {
  if (itemDraftIsNoop(payload, live)) {
    if (draft) await removeDrafts([draft.id])
    return false
  }
  await putDraft({
    entity,
    entityId,
    op: DraftOp.Save,
    payload,
    base: live,
    module: LIST_CONFIG[entity].module,
    userId: admin.id,
  })
  return true
}

// ——— Lists ———

export async function saveListDraft(input: SaveListDraftInput): Promise<DraftActionResult> {
  const parsedInput = saveSchema.safeParse(input)
  if (!parsedInput.success) return failure(ACTION_MESSAGES.failed)
  const { entity, id } = parsedInput.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  if (!(await draftAllowed(admin))) return tooMany()
  const parsed = config.schema.safeParse(parsedInput.data.values)
  if (!parsed.success) return invalid(parsed.error)
  const values = parsed.data
  if (!(await imagesAreLive(db, listImageIds(values)))) return failure(CONTENT_RESULTS.imageMissing)

  const entityId = id ?? randomUUID()
  const [live, draft] = id ? await Promise.all([liveItem(entity, id), findDraft(entity, id)]) : [null, null]
  // An id must be a live item or a new item that only exists as a draft
  if (id && !live && !(draft?.op === DraftOp.Save && draft.base === null)) return failure(CONTENT_RESULTS.notFound)
  if (entity === ContentEntity.Speciality && 'slug' in values) {
    const others = await loadListWithDrafts(ContentEntity.Speciality)
    if (others.some((item) => item.id !== entityId && item.values.slug === values.slug)) {
      return failure(CONTENT_RESULTS.slugTaken)
    }
  }

  const changed = await storeItemDraft(admin, entity, entityId, { ...itemPayload(draft), values }, live, draft)
  refresh()
  if (!changed) return ok(DRAFT_RESULTS.unchanged, entityId)
  return ok(id ? DRAFT_RESULTS.saved : DRAFT_RESULTS.added(LIST_LABELS[entity].one), entityId)
}

export async function setListDraftActive(input: ToggleListItemInput): Promise<DraftActionResult> {
  const parsed = toggleSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const { entity, id, isActive } = parsed.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  if (!(await draftAllowed(admin))) return tooMany()
  const label = LIST_LABELS[entity].one

  const [live, draft] = await Promise.all([liveItem(entity, id), findDraft(entity, id)])
  if (!live && !(draft?.op === DraftOp.Save && draft.base === null)) return failure(CONTENT_RESULTS.notFound)
  if (!isActive) {
    const items = await loadListWithDrafts(entity)
    const visibleOthers = items.filter((item) => item.isActive && item.id !== id).length
    if (visibleOthers < (config.minActive ?? 0)) return failure(CONTENT_RESULTS.minActive(label))
  }

  const changed = await storeItemDraft(admin, entity, id, { ...itemPayload(draft), isActive }, live, draft)
  refresh()
  if (!changed) return ok(DRAFT_RESULTS.unchanged, id)
  return ok(isActive ? DRAFT_RESULTS.shown(label) : DRAFT_RESULTS.hidden(label), id)
}

export async function deleteListDraft(input: ListItemRef): Promise<DraftActionResult> {
  const parsed = refSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const { entity, id } = parsed.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  if (!(await draftAllowed(admin))) return tooMany()
  const label = LIST_LABELS[entity].one

  const [live, draft] = await Promise.all([liveItem(entity, id), findDraft(entity, id)])
  if (!live) {
    // A new item that was never published: deleting it just drops its draft
    if (!draft) return failure(CONTENT_RESULTS.notFound)
    await removeDrafts([draft.id])
    refresh()
    return ok(DRAFT_RESULTS.removedNew(label))
  }
  const items = await loadListWithDrafts(entity)
  const target = items.find((item) => item.id === id)
  const visibleOthers = items.filter((item) => item.isActive && item.id !== id).length
  if (target?.isActive && visibleOthers < (config.minActive ?? 0)) return failure(CONTENT_RESULTS.minActive(label))

  await putDraft({
    entity,
    entityId: id,
    op: DraftOp.Delete,
    payload: null,
    base: live,
    module: config.module,
    userId: admin.id,
  })
  refresh()
  return ok(DRAFT_RESULTS.deleted(label), id)
}

export async function reorderListDraft(input: ReorderListInput): Promise<DraftActionResult> {
  const parsed = reorderSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const { entity, ids } = parsed.data
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  if (!(await draftAllowed(admin))) return tooMany()

  const [items, liveItems] = await Promise.all([loadListWithDrafts(entity), loadListItems(entity)])
  const sameItems = items.length === ids.length && items.every((item) => ids.includes(item.id))
  if (!sameItems) return failure(CONTENT_RESULTS.listChanged)

  const existing = await findDraft(entity, LIST_ENTITY_ID)
  if (
    sameJson(
      ids,
      liveItems.map((item) => item.id),
    )
  ) {
    if (existing) await removeDrafts([existing.id])
  } else {
    await putDraft({
      entity,
      entityId: LIST_ENTITY_ID,
      op: DraftOp.Reorder,
      payload: { ids },
      base: null,
      module: config.module,
      userId: admin.id,
    })
  }
  refresh()
  return ok(DRAFT_RESULTS.reordered)
}

// ——— Settings ———

export async function saveSettingDraft(input: { key: SettingKey; value: unknown }): Promise<DraftActionResult> {
  const parsedInput = settingSchema.safeParse(input)
  if (!parsedInput.success) return failure(ACTION_MESSAGES.failed)
  const { key } = parsedInput.data
  const config = SETTING_CONFIG[key]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  if (!(await draftAllowed(admin))) return tooMany()
  const parsed = settingSchemas[key].safeParse(parsedInput.data.value)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await imagesAreLive(db, settingImageIds(parsed.data)))) return failure(CONTENT_RESULTS.imageMissing)

  const [live, draft] = await Promise.all([readSetting(key), findDraft(ContentEntity.Setting, key)])
  // Browser icons are made from the logo when the change is published; until then the draft keeps the live ones
  const value =
    key === SettingKey.Branding
      ? { ...parsed.data, icons: (live as SettingValue<SettingKey.Branding>).icons }
      : parsed.data
  if (sameJson(value, live)) {
    if (draft) await removeDrafts([draft.id])
    refresh()
    return ok(DRAFT_RESULTS.unchanged, key)
  }
  await putDraft({
    entity: ContentEntity.Setting,
    entityId: key,
    op: DraftOp.Save,
    payload: value,
    base: live,
    module: config.module,
    userId: admin.id,
  })
  refresh()
  return ok(DRAFT_RESULTS.saved, key)
}

// ——— History ———

/** Restoring a version in the editor makes it a draft (published with everything else) instead of writing live. */
export async function restoreVersionAsDraft(input: { id: string }): Promise<DraftActionResult> {
  await requireActionAdmin()
  const parsed = idSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const version = await findVersion(parsed.data.id)
  if (!version) return failure(CONTENT_RESULTS.notFound)

  if (version.entity === ContentEntity.Setting) {
    const key = z.enum(SettingKey).parse(version.entityId)
    return saveSettingDraft({ key, value: version.snapshot })
  }

  const entity = version.entity
  const config = LIST_CONFIG[entity]
  const admin = await requireActionPermission(config.module, AccessLevel.Edit)
  if (!(await draftAllowed(admin))) return tooMany()
  const snapshot = z.object({ isActive: z.boolean(), values: config.schema }).safeParse(version.snapshot)
  if (!snapshot.success) return invalid(snapshot.error)
  const { isActive, values } = snapshot.data
  if (!(await imagesAreLive(db, listImageIds(values)))) return failure(CONTENT_RESULTS.imageMissing)

  const [live, draft] = await Promise.all([liveItem(entity, version.entityId), findDraft(entity, version.entityId)])
  // A deleted item comes back as a new item with its old id
  const changed = await storeItemDraft(admin, entity, version.entityId, { values, isActive }, live, draft)
  refresh()
  return ok(changed ? DRAFT_RESULTS.restored : DRAFT_RESULTS.unchanged, version.entityId)
}

// ——— Change list ———

const settingKeyOf = (draft: DraftRow) => z.enum(SettingKey).parse(draft.entityId)

/** What a draft is, for the change list and messages. */
function describeDraft(draft: DraftRow): string {
  if (draft.entity === ContentEntity.Setting) return capitalise(SETTING_LABELS[settingKeyOf(draft)])
  const entity = draft.entity
  if (draft.op === DraftOp.Reorder) return DRAFT_RESULTS.orderOf(LIST_LABELS[entity].many)
  const payload = itemPayload(draft)
  const base = draft.base as ListSnapshot<ListEntity> | null
  const values = payload.values ?? base?.values
  const name = values ? LIST_CONFIG[entity].describe(values as never) : ''
  return name ? `${capitalise(LIST_LABELS[entity].one)} · ${name}` : capitalise(LIST_LABELS[entity].one)
}

/** The live state a draft is compared with: the setting value or the item snapshot (null when deleted). */
async function liveStateOf(draft: DraftRow): Promise<unknown> {
  if (draft.entity === ContentEntity.Setting) return readSetting(settingKeyOf(draft))
  if (draft.op === DraftOp.Reorder) return null
  return liveItem(draft.entity, draft.entityId)
}

async function toEntry(admin: CurrentAdmin, draft: DraftRow, byName: string | null): Promise<DraftEntry> {
  return {
    id: draft.id,
    entity: draft.entity,
    entityId: draft.entityId,
    op: draft.op,
    module: draft.module,
    label: describeDraft(draft),
    byName,
    at: draft.updatedAt.toISOString(),
    canEdit: hasAccess(admin, draft.module, AccessLevel.Edit),
    conflict: hasConflict(draft, await liveStateOf(draft)),
    isNew: draft.op === DraftOp.Save && draft.base === null && draft.entity !== ContentEntity.Setting,
  }
}

/** Every pending change in the sections the user can see, oldest first. */
export async function getDrafts(): Promise<DraftEntry[]> {
  const admin = await requireActionAdmin()
  const rows = await listDraftRows()
  const visible = rows.filter(({ draft }) => hasAccess(admin, draft.module, AccessLevel.View))
  return Promise.all(visible.map(({ draft, byName }) => toEntry(admin, draft, byName)))
}

export async function discardDraft(input: { id: string }): Promise<ActionResult> {
  await requireActionAdmin()
  const parsed = idSchema.safeParse(input)
  if (!parsed.success) return failure(ACTION_MESSAGES.failed)
  const draft = await findDraftById(parsed.data.id)
  if (!draft) return failure(CONTENT_RESULTS.notFound)
  const admin = await requireActionPermission(draft.module, AccessLevel.Edit)
  if (!(await draftAllowed(admin))) return tooMany()
  await removeDrafts([draft.id])
  refresh()
  return ok(DRAFT_RESULTS.discarded)
}

/** Discards every draft the user may edit; drafts in other sections stay. */
export async function discardAllDrafts(): Promise<ActionResult> {
  const admin = await requireActionAdmin()
  if (!(await draftAllowed(admin))) return tooMany()
  const rows = await listDraftRows()
  const mine = rows.filter(({ draft }) => hasAccess(admin, draft.module, AccessLevel.Edit))
  await removeDrafts(mine.map(({ draft }) => draft.id))
  refresh()
  const skipped = rows.length - mine.length
  return ok(DRAFT_RESULTS.discardedAll(mine.length) + (skipped ? DRAFT_RESULTS.skipped(skipped) : ''))
}

// ——— Publish ———

/** A draft checked and ready to write. */
type Prepared = { draft: DraftRow; label: string; apply: (tx: Transaction, userId: string) => Promise<unknown> }

/** Re-validates a draft against today's rules and turns it into a write; a string says why it can't be published. */
async function prepare(draft: DraftRow): Promise<Prepared | string> {
  const label = describeDraft(draft)
  if (draft.entity === ContentEntity.Setting) {
    const key = settingKeyOf(draft)
    const parsed = settingSchemas[key].safeParse(draft.payload)
    if (!parsed.success) return parsed.error.issues[0]?.message ?? ACTION_MESSAGES.failed
    if (!(await imagesAreLive(db, settingImageIds(parsed.data)))) return CONTENT_RESULTS.imageMissing
    const previous = await readSetting(key)
    const value = await withDerivedFields(key, parsed.data as SettingValue<typeof key>, previous)
    return { draft, label, apply: (tx, userId) => applySetting(tx, userId, key, value, previous) }
  }

  const entity = draft.entity
  if (draft.op === DraftOp.Reorder) {
    const parsed = reorderPayloadSchema.safeParse(draft.payload)
    if (!parsed.success) return ACTION_MESSAGES.failed
    return { draft, label, apply: (tx, userId) => applyReorder(tx, userId, entity, parsed.data.ids, { strict: false }) }
  }
  if (draft.op === DraftOp.Delete) {
    return {
      draft,
      label,
      apply: (tx, userId) => applyListDelete(tx, userId, entity, draft.entityId, { allowMissing: true }),
    }
  }

  const payload = itemPayloadSchema.safeParse(draft.payload)
  if (!payload.success) return ACTION_MESSAGES.failed
  let values: unknown
  if (payload.data.values !== undefined) {
    const parsed = LIST_CONFIG[entity].schema.safeParse(payload.data.values)
    if (!parsed.success) return parsed.error.issues[0]?.message ?? ACTION_MESSAGES.failed
    if (!(await imagesAreLive(db, listImageIds(parsed.data)))) return CONTENT_RESULTS.imageMissing
    values = parsed.data
  }
  const change = { values: values as never, isActive: payload.data.isActive }
  const create = draft.base === null
  return {
    draft,
    label,
    apply: (tx, userId) => applyListItem(tx, userId, entity, draft.entityId, change, { create }),
  }
}

/** Raised inside the publish transaction to roll every write back. */
class PublishProblem extends Error {}

const tagsOf = (draft: DraftRow): CacheTag[] =>
  draft.entity === ContentEntity.Setting ? [CacheTag.Settings] : LIST_CONFIG[draft.entity].tags

export async function publishDrafts(input: PublishDraftsInput = {}): Promise<PublishResult> {
  const admin = await requireActionAdmin()
  const empty = { published: 0, skipped: 0, conflicts: [] }
  const parsedInput = publishSchema.safeParse(input)
  if (!parsedInput.success) return { ...failure(ACTION_MESSAGES.failed), ...empty }
  if (!(await withinRateLimit(RateLimitScope.Publish, admin.id))) return { ...tooMany(), ...empty }
  const { ids, force = [] } = parsedInput.data

  const rows = await listDraftRows()
  const selected = ids ? rows.filter(({ draft }) => ids.includes(draft.id)) : rows
  const mine = selected.filter(({ draft }) => hasAccess(admin, draft.module, AccessLevel.Edit))
  const skipped = selected.length - mine.length
  if (!mine.length) return { ...failure(DRAFT_RESULTS.nothingToPublish), ...empty, skipped }

  const entries = await Promise.all(mine.map(({ draft, byName }) => toEntry(admin, draft, byName)))
  const conflicts = entries.filter((entry) => entry.conflict && !force.includes(entry.id))
  if (conflicts.length) {
    return { ...failure(DRAFT_RESULTS.conflicts(conflicts.length)), published: 0, skipped, conflicts }
  }

  const prepared: Prepared[] = []
  for (const { draft } of mine) {
    const result = await prepare(draft)
    if (typeof result === 'string') {
      return { ...failure(DRAFT_RESULTS.failedItem(describeDraft(draft), result)), ...empty, skipped }
    }
    prepared.push(result)
  }

  let current: Prepared | null = null
  try {
    await db.transaction(async (tx) => {
      for (const item of publishOrder(
        prepared.map((entry) => ({ ...entry, op: entry.draft.op, payload: entry.draft.payload })),
      )) {
        current = item
        const result = await item.apply(tx, admin.id)
        if (isProblem(result)) throw new PublishProblem(result.error)
      }
      await removeDrafts(
        prepared.map(({ draft }) => draft.id),
        tx,
      )
    })
  } catch (error) {
    const label = (current as Prepared | null)?.label ?? ''
    if (error instanceof PublishProblem) {
      return { ...failure(DRAFT_RESULTS.failedItem(label, error.message)), ...empty, skipped }
    }
    if (isUniqueViolation(error)) {
      return { ...failure(DRAFT_RESULTS.failedItem(label, CONTENT_RESULTS.slugTaken)), ...empty, skipped }
    }
    throw error
  }

  revalidateContent(...new Set(prepared.flatMap(({ draft }) => tagsOf(draft))))
  refresh()
  const message = DRAFT_RESULTS.published(prepared.length) + (skipped ? DRAFT_RESULTS.skipped(skipped) : '')
  return { status: ActionStatus.Success, message, published: prepared.length, skipped, conflicts: [] }
}
