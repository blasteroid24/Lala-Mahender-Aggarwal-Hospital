import { Suspense } from 'react'
import type { Metadata } from 'next'
import { forbidden, notFound } from 'next/navigation'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { WebsitePageScreen } from '@/components/admin/website/WebsitePageScreen'
import { WEBSITE_COPY, findWebsitePage, publicSectionHref, websiteSectionHref } from '@/constants/admin/website'
import { canOpenNavLink } from '@/lib/admin-navigation'
import { countListItems } from '@/server/admin/content/load'
import { requireAdmin } from '@/server/auth/session'
import type { WebsitePageRouteProps, WebsiteSectionRow } from '@/types/admin/website'

export async function generateMetadata({ params }: WebsitePageRouteProps): Promise<Metadata> {
  const page = findWebsitePage((await params).page)
  return { title: page?.title }
}

async function WebsitePageContent({ params }: WebsitePageRouteProps) {
  const config = findWebsitePage((await params).page)
  if (!config) notFound()
  const admin = await requireAdmin()
  const sections = config.sections.filter((section) => canOpenNavLink(admin, section))
  if (!sections.length) forbidden()
  const rows: WebsiteSectionRow[] = await Promise.all(
    sections.map(async (section) => {
      const counts = section.list ? await countListItems(section.list) : null
      return {
        ...section,
        href: websiteSectionHref(config.page, section.section),
        previewHref: publicSectionHref(config.publicPath, section.anchor),
        status: counts ? WEBSITE_COPY.status(counts.visible, counts.hidden) : null,
      }
    }),
  )
  return <WebsitePageScreen config={config} rows={rows} />
}

export default function WebsitePage(props: WebsitePageRouteProps) {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <WebsitePageContent {...props} />
    </Suspense>
  )
}
