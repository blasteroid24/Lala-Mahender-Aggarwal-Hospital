import 'server-only'
import { and, asc, eq, inArray } from 'drizzle-orm'
import { db } from '@/db'
import { contentDrafts, user } from '@/db/schema'
import type { AdminModule } from '@/enums/admin'
import { ContentEntity, type DraftOp, type SettingKey } from '@/enums/content'
import { applyListDrafts, applySettingDraft } from '@/lib/drafts'
import { readSetting } from '@/server/content/settings'
import type { ListEntity, ListValues } from '@/types/admin/content'
import type { DraftedItem } from '@/types/admin/drafts'
import type { DbExecutor } from '@/types/db'
import type { SettingValue } from '@/types/settings'
import { LIST_CONFIG } from './lists'
import { listRows } from './repository'

// Drafts are read straight from the database (never cached): they only matter to signed-in admins and the preview.

export type DraftRow = typeof contentDrafts.$inferSelect

export async function listDraftRows(executor: DbExecutor = db) {
  return executor
    .select({ draft: contentDrafts, byName: user.name })
    .from(contentDrafts)
    .leftJoin(user, eq(user.id, contentDrafts.updatedBy))
    .orderBy(asc(contentDrafts.createdAt))
}

export async function draftsOf(entity: ContentEntity, executor: DbExecutor = db): Promise<DraftRow[]> {
  return executor.select().from(contentDrafts).where(eq(contentDrafts.entity, entity))
}

export async function findDraft(entity: ContentEntity, entityId: string, executor: DbExecutor = db) {
  const [row] = await executor
    .select()
    .from(contentDrafts)
    .where(and(eq(contentDrafts.entity, entity), eq(contentDrafts.entityId, entityId)))
  return row ?? null
}

export async function findDraftById(id: string, executor: DbExecutor = db) {
  const [row] = await executor.select().from(contentDrafts).where(eq(contentDrafts.id, id))
  return row ?? null
}

type PutDraft = {
  entity: ContentEntity
  entityId: string
  op: DraftOp
  payload: unknown
  /** Only used when the draft is new: later edits keep the base the first one recorded. */
  base: unknown
  module: AdminModule
  userId: string
}

/** Creates or replaces the draft of one item / setting / list order. */
export async function putDraft(draft: PutDraft, executor: DbExecutor = db) {
  await executor
    .insert(contentDrafts)
    .values({
      entity: draft.entity,
      entityId: draft.entityId,
      op: draft.op,
      payload: draft.payload,
      base: draft.base,
      module: draft.module,
      updatedBy: draft.userId,
    })
    .onConflictDoUpdate({
      target: [contentDrafts.entity, contentDrafts.entityId],
      set: { op: draft.op, payload: draft.payload, updatedBy: draft.userId, updatedAt: new Date() },
    })
}

export async function removeDrafts(ids: string[], executor: DbExecutor = db) {
  if (!ids.length) return
  await executor.delete(contentDrafts).where(inArray(contentDrafts.id, ids))
}

/** A list as the preview shows it: live items (hidden ones included) with every draft applied. */
export async function loadListWithDrafts<E extends ListEntity>(entity: E): Promise<DraftedItem<ListValues[E]>[]> {
  const [rows, drafts] = await Promise.all([listRows(db, entity), draftsOf(entity)])
  const items = rows.map((row) => ({
    id: row.id,
    isActive: row.isActive,
    values: LIST_CONFIG[entity].toValues(row as never),
  }))
  return applyListDrafts(items, drafts)
}

/** A setting's value with its draft applied. */
export async function loadSettingWithDraft<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  const [live, draft] = await Promise.all([readSetting(key), findDraft(ContentEntity.Setting, key)])
  return applySettingDraft(live, draft ?? undefined)
}
