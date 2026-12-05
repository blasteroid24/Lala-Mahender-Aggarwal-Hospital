import { Suspense } from 'react'
import type { Metadata } from 'next'
import { forbidden, notFound } from 'next/navigation'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { EditorWithPreview } from '@/components/admin/website/EditorWithPreview'
import { SectionEditors } from '@/components/admin/website/SectionEditors'
import { findWebsitePage, findWebsiteSection } from '@/constants/admin/website'
import { canOpenNavLink } from '@/lib/admin-navigation'
import { requireAdmin } from '@/server/auth/session'
import type { WebsiteSectionRouteProps } from '@/types/admin/website'

async function findSection(params: WebsiteSectionRouteProps['params']) {
  const { page: pageKey, section: sectionKey } = await params
  const page = findWebsitePage(pageKey)
  const section = page ? findWebsiteSection(page, sectionKey) : undefined
  return page && section ? { page, section } : null
}

export async function generateMetadata({ params }: WebsiteSectionRouteProps): Promise<Metadata> {
  const found = await findSection(params)
  return { title: found ? `${found.section.title} · ${found.page.title}` : undefined }
}

async function SectionContent({ params }: WebsiteSectionRouteProps) {
  const found = await findSection(params)
  if (!found) notFound()
  const { page, section } = found
  const admin = await requireAdmin()
  if (!canOpenNavLink(admin, section)) forbidden()
  return (
    <EditorWithPreview
      back={{ href: page.route, label: page.title }}
      previewPath={page.publicPath}
      anchor={section.anchor}
    >
      <SectionEditors page={page.page} section={section.section} admin={admin} />
    </EditorWithPreview>
  )
}

export default function WebsiteSectionPage(props: WebsiteSectionRouteProps) {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <SectionContent {...props} />
    </Suspense>
  )
}
