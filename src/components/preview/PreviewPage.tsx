import { Suspense, type ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { SiteChromeView } from '@/components/layout/SiteChrome'
import { AdminRoute } from '@/enums/admin'
import type { WebsitePage } from '@/enums/website'
import { editMarks } from '@/lib/edit-marks'
import { getCurrentAdmin, needsTwoFactorSetup } from '@/server/auth/session'
import { draftSource } from '@/server/content/draft'
import { loadChrome } from '@/server/content/source'
import type { EditMarks } from '@/types/edit'

type PreviewPageProps = { page: WebsitePage; render: (marks: EditMarks) => Promise<ReactNode> }

/** A public page with drafts applied and clickable parts, wrapped in the site's header and footer. Signed-in
 *  admins only. Its own Suspense boundary: everything here is read per request (session, drafts). */
export function PreviewPage(props: PreviewPageProps) {
  return (
    <Suspense fallback={null}>
      <PreviewPageContent {...props} />
    </Suspense>
  )
}

async function PreviewPageContent({ page, render }: PreviewPageProps) {
  const admin = await getCurrentAdmin()
  if (!admin || needsTwoFactorSetup(admin)) redirect(AdminRoute.Login)
  const marks = editMarks(admin, page)
  const [chrome, content] = await Promise.all([loadChrome(draftSource), render(marks)])
  return (
    <SiteChromeView {...chrome} marks={marks}>
      {content}
    </SiteChromeView>
  )
}
