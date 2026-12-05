import { Suspense } from 'react'
import type { Metadata } from 'next'
import { forbidden } from 'next/navigation'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { HospitalDetailsScreen } from '@/components/admin/editors/HospitalDetailsScreen'
import { EditorWithPreview } from '@/components/admin/website/EditorWithPreview'
import { adminPageTitle } from '@/constants/admin/navigation'
import { AdminModule, AdminRoute } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { AppRoute, HomeSection } from '@/enums/routes'
import { moduleAccess } from '@/lib/permissions'
import { loadPreviews, loadSettingValue } from '@/server/admin/content/load'
import { requireAdmin } from '@/server/auth/session'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.HospitalDetails) }

async function HospitalDetailsContent() {
  const admin = await requireAdmin()
  const brandingAccess = moduleAccess(admin, AdminModule.Branding)
  const contactAccess = moduleAccess(admin, AdminModule.Contact)
  if (!brandingAccess.canView && !contactAccess.canView) forbidden()
  const [branding, seo, contact, hours, socials] = await Promise.all([
    loadSettingValue(SettingKey.Branding),
    loadSettingValue(SettingKey.Seo),
    loadSettingValue(SettingKey.Contact),
    loadSettingValue(SettingKey.Hours),
    loadSettingValue(SettingKey.Socials),
  ])
  return (
    // The homepage's contact band shows most of these at once: phones, address, hours and the footer below
    <EditorWithPreview previewPath={AppRoute.Home} anchor={HomeSection.Contact}>
      <HospitalDetailsScreen
        branding={branding}
        seo={seo}
        contact={contact}
        hours={hours}
        socials={socials}
        previews={await loadPreviews([], [branding, seo])}
        brandingAccess={brandingAccess}
        contactAccess={contactAccess}
      />
    </EditorWithPreview>
  )
}

export default function HospitalDetailsPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <HospitalDetailsContent />
    </Suspense>
  )
}
