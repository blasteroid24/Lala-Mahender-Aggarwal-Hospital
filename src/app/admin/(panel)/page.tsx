import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { HomeScreen } from '@/components/admin/overview/HomeScreen'
import { RECENT_ACTIVITY_COUNT } from '@/constants/admin/activity'
import { adminPageTitle } from '@/constants/admin/navigation'
import { HOME_TASKS } from '@/constants/admin/overview'
import { CONTENT_MODULES } from '@/constants/admin/permissions'
import { AccessLevel, AdminModule, AdminRoute } from '@/enums/admin'
import { hasAccess } from '@/lib/permissions'
import { recentActivity } from '@/server/admin/activity'
import { listDraftRows } from '@/server/admin/content/drafts'
import { requirePermission } from '@/server/auth/session'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.Overview) }

async function HomeContent() {
  const admin = await requirePermission(AdminModule.Overview, AccessLevel.View)
  const canSeeChanges = hasAccess(admin, AdminModule.ActivityLog, AccessLevel.View)
  const tasks = HOME_TASKS.filter((task) => hasAccess(admin, task.module, AccessLevel.Edit))
  const canEditWebsite = CONTENT_MODULES.some((module) => hasAccess(admin, module, AccessLevel.Edit))
  return (
    <HomeScreen
      firstName={admin.name.trim().split(/\s+/)[0] ?? admin.name}
      tasks={tasks}
      pendingChanges={canEditWebsite ? (await listDraftRows()).length : null}
      recentChanges={canSeeChanges ? await recentActivity(RECENT_ACTIVITY_COUNT) : null}
    />
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <HomeContent />
    </Suspense>
  )
}
