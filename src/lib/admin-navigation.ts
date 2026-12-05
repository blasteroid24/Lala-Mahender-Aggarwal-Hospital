import { ADMIN_NAV, isNavParent } from '@/constants/admin/navigation'
import { AccessLevel, AdminNavGroup, type AdminRoute } from '@/enums/admin'
import { hasAccess, isSuperAdmin } from '@/lib/permissions'
import type { AdminNavLink } from '@/types/admin/navigation'
import type { PermissionSubject } from '@/types/admin/permissions'

/** Whether the user may open a sidebar link: View on any of its modules, or super admin for admin-only links. */
export function canOpenNavLink(subject: PermissionSubject, link: Pick<AdminNavLink, 'modules'>): boolean {
  if (link.modules === null) return isSuperAdmin(subject.role)
  return link.modules.some((module) => hasAccess(subject, module, AccessLevel.View))
}

/** Sidebar routes the user may open: links they have access to, plus dev tools locally. */
export function visibleAdminRoutes(subject: PermissionSubject, showDeveloperTools: boolean): AdminRoute[] {
  return ADMIN_NAV.flatMap((section) =>
    section.entries
      .flatMap((entry) => (isNavParent(entry) ? entry.children : [entry]))
      .filter((link) =>
        section.group === AdminNavGroup.Developer ? showDeveloperTools : canOpenNavLink(subject, link),
      )
      .map((link) => link.href),
  )
}
