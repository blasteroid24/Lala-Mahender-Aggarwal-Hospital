import type { CSSProperties } from 'react'
import { cookies } from 'next/headers'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import {
  SIDEBAR_COLLAPSED_VALUE,
  SIDEBAR_COOKIE_NAME,
  SIDEBAR_WIDTH,
  SIDEBAR_WIDTH_ICON,
} from '@/constants/admin/shell'
import { ROLE_LABELS } from '@/constants/admin/users'
import { SettingKey } from '@/enums/content'
import { visibleAdminRoutes } from '@/lib/admin-navigation'
import { APP_ENV_POLICY } from '@/server/app-env'
import { requireAdmin } from '@/server/auth/session'
import { getSetting } from '@/server/content/settings'
import type { AdminShellProps } from '@/types/admin/shell'
import { AdminSidebar } from './AdminSidebar'
import { AdminTopBar } from './AdminTopBar'

/** The floating sidebar card is narrower than the shadcn default and leaves the backdrop visible around it. */
const SIDEBAR_SIZE = { '--sidebar-width': SIDEBAR_WIDTH, '--sidebar-width-icon': SIDEBAR_WIDTH_ICON } as CSSProperties

/** Sidebar + top bar around every signed-in admin screen. Sends signed-out visitors to the sign-in page and shows
 *  only the sections the user may open. Reads the sidebar cookie so a collapsed rail stays collapsed on reload. */
export async function AdminShell({ children }: AdminShellProps) {
  const [cookieStore, branding, admin] = await Promise.all([cookies(), getSetting(SettingKey.Branding), requireAdmin()])
  const isSidebarOpen = cookieStore.get(SIDEBAR_COOKIE_NAME)?.value !== SIDEBAR_COLLAPSED_VALUE
  const user = { name: admin.name, email: admin.email, roleLabel: ROLE_LABELS[admin.role] }

  return (
    <SidebarProvider defaultOpen={isSidebarOpen} style={SIDEBAR_SIZE}>
      <AdminSidebar allowedRoutes={visibleAdminRoutes(admin, APP_ENV_POLICY.showDeveloperTools)} />
      <SidebarInset>
        <AdminTopBar user={user} brandName={branding.shortName} />
        <div data-intro-content data-shell-content className="flex-1 px-3 pt-2 pb-6 md:pr-4">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
