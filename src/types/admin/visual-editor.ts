import type { ReactNode, Ref } from 'react'
import type { AdminModule } from '@/enums/admin'
import type { ContentEntity, SettingKey } from '@/enums/content'
import type { EditTarget } from '@/enums/edit-target'
import type { AppRoute } from '@/enums/routes'
import type { PreviewDevice, WebsitePage } from '@/enums/website'
import type { DraftEntry } from '@/types/admin/drafts'

export type EditorPageConfig = { page: WebsitePage; title: string; publicPath: AppRoute; previewPath: string }

export type EditTargetConfig = {
  key: EditTarget
  label: string
  /** Null: on every page (header, footer, page settings). */
  page: WebsitePage | null
  modules: AdminModule[]
  entities: ContentEntity[]
  settings: SettingKey[]
}

/** A part of the current page as the editor's picker lists it. */
export type EditorTargetItem = { key: EditTarget; label: string; canEdit: boolean }

export type VisualEditorProps = {
  page: WebsitePage
  target: EditTarget | null
  targets: EditorTargetItem[]
  drafts: DraftEntry[]
  /** The edit panel for `target`, rendered on the server. */
  panel: ReactNode
}

export type PreviewFrameProps = {
  src: string
  device: PreviewDevice
  title: string
  /** The editor talks to the frame (postMessage). */
  frameRef?: Ref<HTMLIFrameElement>
}
