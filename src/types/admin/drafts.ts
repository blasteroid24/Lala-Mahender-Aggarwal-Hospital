import type { AdminModule } from '@/enums/admin'
import type { ContentEntity, DraftOp } from '@/enums/content'
import type { ActionResult } from '@/types/admin/actions'
import type { ListEntity, ListValues } from '@/types/admin/content'

/** The parts of a `content_drafts` row the overlay and publish logic need. */
export type DraftLike = { entityId: string; op: DraftOp; payload: unknown; base: unknown }

/** A list item's Save draft: new values, a new visibility, or both. */
export type ListItemDraftPayload<E extends ListEntity = ListEntity> = { values?: ListValues[E]; isActive?: boolean }

/** A list's Reorder draft. */
export type ReorderDraftPayload = { ids: string[] }

/** An item as the overlay sees it — live, or with its draft applied. */
export type OverlayItem<V> = { id: string; isActive: boolean; values: V }

/** An item after the overlay: `draft` says whether (and how) it differs from the live site. */
export type DraftedItem<V> = OverlayItem<V> & { draft: DraftOp | null; isNew: boolean }

/** One pending change in the change list. */
export type DraftEntry = {
  id: string
  entity: ContentEntity
  entityId: string
  op: DraftOp
  module: AdminModule
  /** What it is, e.g. "FAQ · Do you accept insurance?" or "Contact details". */
  label: string
  byName: string | null
  /** ISO date-time of the last edit. */
  at: string
  /** The current user may publish or discard it. */
  canEdit: boolean
  /** The live item changed (or was deleted) after this draft was started. */
  conflict: boolean
  /** A new item that isn't on the website yet. */
  isNew: boolean
}

/** Result of saving a draft: the item's id (new items get theirs here). */
export type DraftActionResult = ActionResult & { entityId?: string }

export type PublishResult = ActionResult & {
  published: number
  /** Drafts left pending because the user can't edit their section. */
  skipped: number
  /** Drafts not published because the live item changed since; publish again with them in `force`, or discard. */
  conflicts: DraftEntry[]
}

/** Arguments of the draft actions. */
export type SaveListDraftInput = { entity: ListEntity; id: string | null; values: unknown }
export type PublishDraftsInput = { ids?: string[]; force?: string[] }
