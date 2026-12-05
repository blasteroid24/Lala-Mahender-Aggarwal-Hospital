import type { AdminModule, AdminNavGroup, AdminNavParent, AdminRoute } from '@/enums/admin'
import type { IconComponent } from '@/types/icons'

export type AdminPageMeta = { title: string; description: string }

export type AdminNavLink = AdminPageMeta & {
  href: AdminRoute
  icon: IconComponent
  /** View on any of these modules opens it; `null` = super admins only. */
  modules: AdminModule[] | null
}

/** An item that opens to show its children (Website, People). */
export type AdminNavParentItem = {
  parent: AdminNavParent
  title: string
  icon: IconComponent
  children: AdminNavLink[]
}

export type AdminNavEntry = AdminNavLink | AdminNavParentItem

export type AdminNavSection = { group: AdminNavGroup; label: string | null; entries: AdminNavEntry[] }
