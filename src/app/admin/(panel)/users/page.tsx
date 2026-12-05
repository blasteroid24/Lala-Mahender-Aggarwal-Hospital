import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { UsersTable } from '@/components/admin/users/UsersTable'
import { adminPageTitle } from '@/constants/admin/navigation'
import { AdminRoute } from '@/enums/admin'
import { listAdminUsers } from '@/server/admin/users'
import { requireSuperAdmin } from '@/server/auth/session'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.Users) }

/** Super admins only (D-034). */
async function UsersContent() {
  const admin = await requireSuperAdmin()
  return <UsersTable users={await listAdminUsers()} currentUserId={admin.id} />
}

export default function UsersPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <UsersContent />
    </Suspense>
  )
}
