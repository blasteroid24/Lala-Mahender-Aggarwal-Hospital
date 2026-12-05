import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { MediaLibraryScreen } from '@/components/admin/media/MediaLibraryScreen'
import { adminPageTitle } from '@/constants/admin/navigation'
import { AdminModule, AdminRoute } from '@/enums/admin'
import { listMediaLibrary } from '@/server/admin/media'
import { openEditor } from '@/server/admin/content/load'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.Media) }

async function MediaContent() {
  const { canEdit } = await openEditor(AdminModule.Media)
  return <MediaLibraryScreen items={await listMediaLibrary()} canEdit={canEdit} />
}

export default function MediaPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <MediaContent />
    </Suspense>
  )
}
