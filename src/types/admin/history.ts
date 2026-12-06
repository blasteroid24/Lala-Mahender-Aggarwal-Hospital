import type { ContentEntity } from '@/enums/content'

/** One field that differs between a saved version and what's live. `path` is the field's keys from the root. */
export type FieldChange = { path: string[]; before: string; after: string }

export type HistoryButtonProps = {
  entity: ContentEntity
  entityId: string
  /** Readable name of the item, shown in the drawer's title. */
  name: string
  /** Shown as a plain button when true, as an icon in a row otherwise. */
  isWide?: boolean
  canRestore: boolean
  /** Called after a restore, e.g. to close the edit dialog that opened the drawer. */
  onRestored?: () => void
}
