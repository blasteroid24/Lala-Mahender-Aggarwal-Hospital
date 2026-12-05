import type { ReactNode } from 'react'
import type { AdminModule } from '@/enums/admin'
import type { IconComponent } from '@/types/icons'
import type { MediaPreview, MediaPreviewMap } from '@/types/admin/content'

/** Shared by every form field: the form value it edits (dot path), its label and where it shows on the site. */
export type BaseFieldProps = { name: string; label: string; hint?: string }

export type TextInputFieldProps = BaseFieldProps & {
  /** Renders a textarea with this many rows. */
  rows?: number
  type?: 'text' | 'email' | 'url' | 'tel'
  placeholder?: string
  inputMode?: 'numeric' | 'tel'
}

export type NumberFieldProps = BaseFieldProps & { min?: number; max?: number }

export type SelectOption = { value: string; label: string; icon?: IconComponent }

export type SelectFieldProps = BaseFieldProps & { options: SelectOption[] }

export type ImageFieldProps = BaseFieldProps & {
  /** Section the form belongs to — decides who may upload from the picker. */
  module: AdminModule
  previews: MediaPreviewMap
  /** Also edit a focal point stored in these two fields (0–100). */
  focus?: { x: string; y: string }
}

export type StringListFieldProps = BaseFieldProps & {
  max: number
  itemLabel: (position: number) => string
  addLabel: string
}

export type FormIdsProviderProps = { prefix: string; children: ReactNode }

export type ImagePickerDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  module: AdminModule
  onPick: (media: MediaPreview) => void
}

export type FocalPointPickerProps = {
  image: MediaPreview
  x: number
  y: number
  onChange: (x: number, y: number) => void
}

export type RichTextEditorProps = {
  id: string
  value: unknown
  onChange: (value: unknown) => void
  isInvalid: boolean
}

export type UploadDropzoneProps = {
  module: AdminModule
  /** Replace the file of this image instead of adding new ones. */
  replaceId?: string
  /** One file at a time (pickers, replace). */
  isSingle?: boolean
  onUploaded: (media: MediaPreview) => void
}
