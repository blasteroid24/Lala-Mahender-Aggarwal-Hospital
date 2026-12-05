import { Suspense } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { UiKitScreen } from '@/components/admin/ui-kit/UiKitScreen'
import { adminPageTitle } from '@/constants/admin/navigation'
import { AdminRoute } from '@/enums/admin'
import { APP_ENV_POLICY } from '@/server/app-env'
import { requireAdmin } from '@/server/auth/session'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.UiKit) }

async function UiKitContent() {
  await requireAdmin()
  return <UiKitScreen />
}

/** Developer-only component gallery — 404 unless APP_ENV=development. */
export default function UiKitPage() {
  if (!APP_ENV_POLICY.showDeveloperTools) notFound()
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <UiKitContent />
    </Suspense>
  )
}
