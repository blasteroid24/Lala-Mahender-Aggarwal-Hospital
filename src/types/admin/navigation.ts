import type { AdminModule, AdminRoute } from '@/enums/admin'
import type { IconComponent } from '@/types/icons'

export type AdminPageMeta = { title: string; description: string }

export type AdminNavLink = AdminPageMeta & {
  href: AdminRoute
  icon: IconComponent
  /** View on any of these modules opens it; `null` = super admins only. */
  modules: AdminModule[] | null
}
