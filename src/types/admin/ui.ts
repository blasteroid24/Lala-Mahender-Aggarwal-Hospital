import type { ReactNode } from 'react'
import type { StatusTone } from '@/enums/admin'
import type { IconComponent } from '@/types/icons'

export type UserAvatarProps = { name: string; size?: 'default' | 'sm' | 'lg' }

export type StatusPillProps = { tone: StatusTone; children: ReactNode }

export type PageHeaderProps = { title: string; description: string }

export type StatTileProps = {
  label: string
  value: number
  hint: string
  icon: IconComponent
  /** Makes the tile a link when the target screen exists. */
  href?: string
}

export type EmptyStateProps = { icon: IconComponent; title: string; description: string; action?: ReactNode }

export type ConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
  isDestructive?: boolean
}

export type FormFieldProps = {
  label: string
  htmlFor: string
  hint?: string
  error?: string
  children: ReactNode
}

/** `label` names the row for the drag handle's screen-reader text. */
export type SortableItem = { id: string; label: string }

export type SortableListProps<T extends SortableItem> = {
  items: T[]
  onReorder: (items: T[]) => void
  renderItem: (item: T) => ReactNode
  /** Read-only: no drag handles. */
  isDisabled?: boolean
}

export type SortableRowProps = { item: SortableItem; isDisabled: boolean; children: ReactNode }

export type SectionCardProps = { title: string; description?: string; action?: ReactNode; children: ReactNode }

export type FormMessageProps = { tone: StatusTone; children: ReactNode }

/** `percent` is 0–100; the unfilled part shows as a striped track. */
export type ProgressMeterProps = { label: string; valueLabel: string; percent: number; tone?: 'primary' | 'light' }
