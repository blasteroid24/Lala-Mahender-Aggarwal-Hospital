import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { ActivityLogScreen } from '@/components/admin/activity/ActivityLogScreen'
import { adminPageTitle } from '@/constants/admin/navigation'
import { AccessLevel, AdminModule, AdminRoute } from '@/enums/admin'
import { listActivity, listActivityUsers, readActivityFilters } from '@/server/admin/activity'
import { requirePermission } from '@/server/auth/session'
import type { SearchParamsProps } from '@/types/admin/auth'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.ActivityLog) }

async function ActivityContent({ searchParams }: SearchParamsProps) {
  await requirePermission(AdminModule.ActivityLog, AccessLevel.View)
  const filters = await readActivityFilters(searchParams)
  const [result, users] = await Promise.all([listActivity(filters), listActivityUsers()])
  return <ActivityLogScreen result={result} filters={filters} users={users} />
}

export default function ActivityLogPage({ searchParams }: PageProps<'/admin/activity'>) {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <ActivityContent searchParams={searchParams} />
    </Suspense>
  )
}
