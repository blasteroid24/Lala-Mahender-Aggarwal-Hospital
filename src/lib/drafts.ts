import { DraftOp } from '@/enums/content'
import type {
  DraftLike,
  DraftedItem,
  ListItemDraftPayload,
  OverlayItem,
  ReorderDraftPayload,
} from '@/types/admin/drafts'

// Pure logic behind drafts and Publish (stage 8, D-050): applying drafts on top of live content for the preview,
// spotting drafts whose live item changed since, and the order Publish applies them in.

/** JSON with object keys sorted — Postgres `jsonb` doesn't keep key order, so plain JSON.stringify can't compare. */
function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`
  if (value && typeof value === 'object') {
    const entries = Object.entries(value)
      .filter(([, child]) => child !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    return `{${entries.map(([key, child]) => `${JSON.stringify(key)}:${stableJson(child)}`).join(',')}}`
  }
  return JSON.stringify(value ?? null)
}

/** Deep equality of two JSON values, ignoring key order. */
export const sameJson = (a: unknown, b: unknown) => stableJson(a) === stableJson(b)

type ItemPayload<V> = { values?: V; isActive?: boolean }

const itemPayload = <V>(draft: DraftLike) => (draft.payload ?? {}) as ItemPayload<V>

/**
 * A list as it will look once its drafts are published: Save drafts change values / visibility (or add new items at
 * the end), Delete drafts remove items, and the list's Reorder draft sets the order — ids it doesn't mention (items
 * added later) keep their place after the ordered ones.
 */
export function applyListDrafts<V>(items: OverlayItem<V>[], drafts: DraftLike[]): DraftedItem<V>[] {
  const byId = new Map(drafts.filter((draft) => draft.op !== DraftOp.Reorder).map((draft) => [draft.entityId, draft]))
  const liveIds = new Set(items.map((item) => item.id))

  const result: DraftedItem<V>[] = []
  for (const item of items) {
    const draft = byId.get(item.id)
    if (draft?.op === DraftOp.Delete) continue
    if (draft?.op !== DraftOp.Save) {
      result.push({ ...item, draft: null, isNew: false })
      continue
    }
    const payload = itemPayload<V>(draft)
    result.push({
      id: item.id,
      isActive: payload.isActive ?? item.isActive,
      values: payload.values ?? item.values,
      draft: DraftOp.Save,
      isNew: false,
    })
  }
  for (const draft of drafts) {
    if (draft.op !== DraftOp.Save || liveIds.has(draft.entityId)) continue
    const payload = itemPayload<V>(draft)
    // A Save draft for an item that's gone from the live list (deleted by someone else) has no values to show
    if ((draft.base !== null && draft.base !== undefined) || !payload.values) continue
    result.push({
      id: draft.entityId,
      isActive: payload.isActive ?? true,
      values: payload.values,
      draft: DraftOp.Save,
      isNew: true,
    })
  }

  const reorder = drafts.find((draft) => draft.op === DraftOp.Reorder)
  if (!reorder) return result
  const { ids } = reorder.payload as ReorderDraftPayload
  const rank = new Map(ids.map((id, index) => [id, index]))
  // Array.prototype.sort is stable, so unranked items keep their order after the ranked ones
  return result.sort((a, b) => (rank.get(a.id) ?? ids.length) - (rank.get(b.id) ?? ids.length))
}

/** A setting's value with its draft (if any) applied. */
export function applySettingDraft<T>(live: T, draft: DraftLike | undefined): T {
  return draft?.op === DraftOp.Save ? (draft.payload as T) : live
}

/**
 * Whether the live item changed since the draft was started. `live` is the item's current snapshot (null when it no
 * longer exists). New items and reorders have no base and never conflict; deleting something that is already gone
 * is fine too.
 */
export function hasConflict(draft: Pick<DraftLike, 'op' | 'base'>, live: unknown): boolean {
  if (draft.base === null || draft.base === undefined) return false
  if (live === null) return draft.op !== DraftOp.Delete
  return !sameJson(draft.base, live)
}

/** Whether a list item's Save draft leaves it exactly as it is live — then the draft can go. */
export function itemDraftIsNoop<V>(payload: ItemPayload<V>, live: Omit<OverlayItem<V>, 'id'> | null) {
  if (!live) return false
  const isActive = payload.isActive ?? live.isActive
  return isActive === live.isActive && sameJson(payload.values ?? live.values, live.values)
}

/**
 * Publish order: everything that adds or shows items first, then hides, then deletes, then new orders — so "at least
 * one visible slide" holds at every step when a change swaps one slide for another, and a reorder sees its new items.
 */
export function publishOrder<D extends Pick<DraftLike, 'op' | 'payload'>>(drafts: D[]): D[] {
  const rank = (draft: D) => {
    if (draft.op === DraftOp.Reorder) return 3
    if (draft.op === DraftOp.Delete) return 2
    const payload = draft.payload as ListItemDraftPayload | null
    return payload && typeof payload === 'object' && payload.isActive === false ? 1 : 0
  }
  return [...drafts].sort((a, b) => rank(a) - rank(b))
}

/**
 * The final order to write for a Reorder draft: its ids that still exist, then any existing items it doesn't mention
 * (added since), in their current order.
 */
export function mergeOrder(draftIds: string[], currentIds: string[]): string[] {
  const current = new Set(currentIds)
  const ordered = draftIds.filter((id) => current.has(id))
  const listed = new Set(ordered)
  return [...ordered, ...currentIds.filter((id) => !listed.has(id))]
}

const IMAGE_FIELD = /^imageId$|ImageId$/

/** Image ids a Save draft points at: `imageId` / `…ImageId` fields of a setting value or of a list item's values. */
export function draftImageIds(payload: unknown): string[] {
  if (!payload || typeof payload !== 'object') return []
  const values = 'values' in payload && payload.values && typeof payload.values === 'object' ? payload.values : payload
  return Object.entries(values).flatMap(([field, id]) =>
    IMAGE_FIELD.test(field) && typeof id === 'string' ? [id] : [],
  )
}
