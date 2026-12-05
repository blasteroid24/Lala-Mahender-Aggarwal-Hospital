import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { OverviewScreen } from '@/components/admin/overview/OverviewScreen'
import { RECENT_ACTIVITY_COUNT } from '@/constants/admin/activity'
import { adminPageTitle } from '@/constants/admin/navigation'
import { AccessLevel, AdminModule, AdminRoute, AdminUserStatus, RolePreset } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { editableModules, hasAccess, isSuperAdmin } from '@/lib/permissions'
import { recentActivity } from '@/server/admin/activity'
import { getContentSummary } from '@/server/admin/overview'
import { listAdminUsers } from '@/server/admin/users'
import { requirePermission } from '@/server/auth/session'
import { getSetting } from '@/server/content/settings'
import type { TeamSummary } from '@/types/admin/overview'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.Overview) }

async function teamSummary(): Promise<TeamSummary> {
  const users = await listAdminUsers()
  const active = users.filter((user) => user.status === AdminUserStatus.Active)
  const pending = users.filter((user) => user.status === AdminUserStatus.Invited).length
  const byRole = Object.values(RolePreset)
    .map((role) => ({ role, count: active.filter((user) => user.role === role).length }))
    .filter(({ count }) => count > 0)
  return { active: active.length, pending, byRole }
}

async function OverviewContent() {
  const admin = await requirePermission(AdminModule.Overview, AccessLevel.View)
  const canSeeActivity = hasAccess(admin, AdminModule.ActivityLog, AccessLevel.View)
  const [branding, summary, activity, team] = await Promise.all([
    getSetting(SettingKey.Branding),
    getContentSummary(),
    canSeeActivity ? recentActivity(RECENT_ACTIVITY_COUNT) : null,
    isSuperAdmin(admin.role) ? teamSummary() : null,
  ])
  return (
    <OverviewScreen
      siteName={branding.shortName}
      summary={summary}
      recentActivity={activity}
      team={team}
      access={{ role: admin.role, editable: editableModules(admin.permissions) }}
    />
  )
}

export default function OverviewPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <OverviewContent />
    </Suspense>
  )
}
