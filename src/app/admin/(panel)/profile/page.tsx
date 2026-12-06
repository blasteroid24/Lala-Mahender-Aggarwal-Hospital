import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { ProfileScreen } from '@/components/admin/profile/ProfileScreen'
import { adminPageTitle } from '@/constants/admin/navigation'
import { AdminRoute, RolePreset } from '@/enums/admin'
import { APP_ENV_POLICY } from '@/server/app-env'
import { requireAdmin } from '@/server/auth/session'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.Profile) }

async function ProfileContent() {
  const admin = await requireAdmin()
  const isRequired = APP_ENV_POLICY.requireSuperAdminTwoFactor && admin.role === RolePreset.SuperAdmin
  return <ProfileScreen admin={admin} canDisableTwoFactor={!isRequired} />
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <ProfileContent />
    </Suspense>
  )
}
