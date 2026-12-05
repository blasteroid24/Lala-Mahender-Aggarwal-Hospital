import type { ReactNode } from 'react'
import type { AdminModule, AdminRoute } from '@/enums/admin'
import type { AppRoute } from '@/enums/routes'
import type { PageSection, PreviewDevice, WebsitePage } from '@/enums/website'
import type { CurrentAdmin } from '@/types/admin/auth'
import type { ListEntity } from '@/types/admin/content'
import type { IconComponent } from '@/types/icons'

export type WebsiteSectionConfig = {
  section: PageSection
  title: string
  /** What this part of the page is, in plain words. */
  description: string
  icon: IconComponent
  /** Permission modules behind the section: View on any of them opens the editor; each card checks its own. */
  modules: AdminModule[]
  /** The list counted on the page screen ("3 showing · 1 hidden"); null for text-only sections. */
  list: ListEntity | null
  /** `id` of the section on the public page; null = the top of the page. */
  anchor: string | null
}

export type WebsitePageConfig = {
  page: WebsitePage
  route: AdminRoute
  title: string
  description: string
  icon: IconComponent
  publicPath: AppRoute
  /** In the order they appear on the website. */
  sections: WebsiteSectionConfig[]
  /** A pointer shown under the sections, e.g. where the contact details are edited. */
  note?: { text: string; label: string; href: AdminRoute }
}

/** A section row on a page screen. */
export type WebsiteSectionRow = WebsiteSectionConfig & {
  href: string
  previewHref: string
  /** "3 showing · 1 hidden" for lists; null for text-only sections. */
  status: string | null
}

export type WebsitePageScreenProps = { config: WebsitePageConfig; rows: WebsiteSectionRow[] }

export type EditorWithPreviewProps = {
  /** "Back to Homepage" link above the editor. */
  back?: { href: string; label: string }
  previewPath: string
  anchor: string | null
  children: ReactNode
}

export type PreviewPaneProps = { path: string; anchor: string | null }

export type PreviewFrameProps = { src: string; anchor: string | null; device: PreviewDevice; title: string }

export type SectionEditorsProps = { page: WebsitePage; section: PageSection; admin: CurrentAdmin }

export type WebsitePageRouteProps = { params: Promise<{ page: string }> }
export type WebsiteSectionRouteProps = { params: Promise<{ page: string; section: string }> }
