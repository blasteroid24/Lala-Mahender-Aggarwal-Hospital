import type { AdminModule } from '@/enums/admin'
import type { MediaPreview } from '@/types/admin/content'
import type { ActionResult } from '@/types/admin/actions'

/** One place an image is used, with the admin screen that edits it. */
export type MediaUsage = { label: string; href: string }

/** A media-library card. */
export type MediaLibraryItem = MediaPreview & {
  /** The largest variant, for the detail view. */
  fullSrc: string
  mime: string
  bytes: number
  /** ISO date-time */
  createdAt: string
  /** ISO date-time; set when the image is in the bin. */
  deletedAt: string | null
  usage: MediaUsage[]
}

/** Where the browser PUTs the file, and the key to finalise afterwards. */
export type UploadTarget = { key: string; url: string; contentType: string }

export type RequestUploadInput = { contentType: string; bytes: number; module: AdminModule }

export type FinaliseUploadInput = {
  key: string
  originalName: string
  alt: string
  module: AdminModule
  /** Replace the file of this image instead of adding a new one. */
  replaceId?: string
}

export type UploadTargetResult = ActionResult & { target?: UploadTarget }
export type UploadResult = ActionResult & { media?: MediaPreview }
export type PickerMediaResult = { items: MediaPreview[] }
export type MediaAltInput = { id: string; alt: string }
export type MediaIdInput = { id: string }

export type MediaDetailSheetProps = {
  item: MediaLibraryItem | null
  canEdit: boolean
  onOpenChange: (open: boolean) => void
}

export type MediaDetailsProps = Omit<MediaDetailSheetProps, 'item'> & { item: MediaLibraryItem }

/** One image in the library grid; `onOpen` gets its id. */
export type MediaTileProps = { item: MediaLibraryItem; onOpen: (id: string) => void }
