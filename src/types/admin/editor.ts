import type { ReactNode } from 'react'
import type { FieldValues } from 'react-hook-form'
import type { z } from 'zod'
import type { DraftOp, SettingKey } from '@/enums/content'
import type { ListEntity, ListItem, ListValues, MediaPreview } from '@/types/admin/content'

/** Any form schema: parses what the form holds into what the server action receives. */
export type FormSchema = z.ZodType<FieldValues, FieldValues>

/** How a list row looks: name, a second line and an optional thumbnail. */
export type ListRowSummary = { title: string; subtitle?: string; thumbnail?: MediaPreview | null }

export type ListEditorProps<E extends ListEntity> = {
  entity: E
  title: string
  description: string
  items: ListItem<E>[]
  canEdit: boolean
  schema: FormSchema
  /** Values of a new, empty item. */
  newValues: ListValues[E]
  summarize: (values: ListValues[E]) => ListRowSummary
  /** The form's fields (rendered inside the edit dialog). */
  fields: ReactNode
  /** Wider dialog for forms with images or rich text. */
  isWide?: boolean
  /** Rendered under the list, e.g. a note about how many the homepage shows. */
  footer?: ReactNode
}

export type ItemEditorDialogProps = {
  entity: ListEntity
  /** null while adding a new item. */
  item: ListItem<ListEntity> | null
  newValues: FieldValues
  schema: FormSchema
  canEdit: boolean
  name: string
  open: boolean
  onOpenChange: (open: boolean) => void
  fields: ReactNode
  isWide?: boolean
}

export type SettingCardProps<K extends SettingKey> = {
  settingKey: K
  title: string
  description?: string
  value: FieldValues
  schema: FormSchema
  canEdit: boolean
  children: ReactNode
  /** The screen's main card gets the hero glass treatment. */
  isMain?: boolean
}

export type ListRowProps = {
  summary: ListRowSummary
  isActive: boolean
  /** Set when the item has an unpublished change (visual editor only). */
  draft?: DraftOp | null
  canEdit: boolean
  isPending: boolean
  onToggle: (isActive: boolean) => void
  onEdit: () => void
  onDelete: () => void
  history: ReactNode
}

export type EditorScreenProps = { canEdit: boolean }
