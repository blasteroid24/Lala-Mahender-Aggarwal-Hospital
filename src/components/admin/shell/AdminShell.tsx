import { cookies } from 'next/headers'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { SIDEBAR_COLLAPSED_VALUE, SIDEBAR_COOKIE_NAME } from '@/constants/admin/shell'
import { ROLE_LABELS } from '@/constants/admin/users'
import { SettingKey } from '@/enums/content'
import { visibleAdminRoutes } from '@/lib/admin-navigation'
import { APP_ENV_POLICY } from '@/server/app-env'
import { requireAdmin } from '@/server/auth/session'
import { getSetting } from '@/server/content/settings'
import type { AdminShellProps } from '@/types/admin/shell'
import { AdminSidebar } from './AdminSidebar'
import { AdminTopBar } from './AdminTopBar'

/** Sidebar + top bar around every signed-in admin screen. Sends signed-out visitors to the sign-in page and shows
 *  only the sections the user may open. Reads the sidebar cookie so a collapsed rail stays collapsed on reload. */
export async function AdminShell({ children }: AdminShellProps) {
  const [cookieStore, branding, admin] = await Promise.all([cookies(), getSetting(SettingKey.Branding), requireAdmin()])
  const isSidebarOpen = cookieStore.get(SIDEBAR_COOKIE_NAME)?.value !== SIDEBAR_COLLAPSED_VALUE
  const user = { name: admin.name, email: admin.email, roleLabel: ROLE_LABELS[admin.role] }

  return (
    <SidebarProvider defaultOpen={isSidebarOpen}>
      <AdminSidebar
        brandName={branding.shortName}
        allowedRoutes={visibleAdminRoutes(admin, APP_ENV_POLICY.showDeveloperTools)}
      />
      <SidebarInset>
        <AdminTopBar user={user} />
        <div className="flex-1 px-2 py-4 md:py-6 md:pr-2 md:pl-0">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
