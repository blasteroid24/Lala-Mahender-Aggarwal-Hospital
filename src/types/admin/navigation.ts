import type { AdminModule, AdminNavGroup, AdminRoute } from '@/enums/admin'
import type { IconComponent } from '@/types/icons'

export type AdminPageMeta = { title: string; description: string }

export type AdminNavItem = AdminPageMeta & {
  href: AdminRoute
  icon: IconComponent
  /** Permission module that gates this item (stage 4); `null` = super admin only. */
  module: AdminModule | null
  /** `false` until the screen is built — shown disabled with a "Soon" badge. */
  isReady: boolean
}

export type AdminNavSection = { group: AdminNavGroup; label: string; items: AdminNavItem[] }
