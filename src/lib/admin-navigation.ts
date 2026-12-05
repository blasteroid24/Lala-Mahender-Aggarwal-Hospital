import { ADMIN_NAV } from '@/constants/admin/navigation'
import { AccessLevel, AdminNavGroup, type AdminRoute } from '@/enums/admin'
import { hasAccess, isSuperAdmin } from '@/lib/permissions'
import type { PermissionSubject } from '@/types/admin/permissions'

/** Sidebar routes the user may open: modules they can at least view, Users for super admins, dev tools locally. */
export function visibleAdminRoutes(subject: PermissionSubject, showDeveloperTools: boolean): AdminRoute[] {
  return ADMIN_NAV.flatMap((section) =>
    section.items
      .filter((item) => {
        if (section.group === AdminNavGroup.Developer) return showDeveloperTools
        if (item.module === null) return isSuperAdmin(subject.role)
        return hasAccess(subject, item.module, AccessLevel.View)
      })
      .map((item) => item.href),
  )
}
