import { AboutPage } from '@/components/pages/AboutPage'
import { PreviewPage } from '@/components/preview/PreviewPage'
import { WebsitePage } from '@/enums/website'
import { draftSource } from '@/server/content/draft'
import { loadAboutPage } from '@/server/content/source'

export default function Page() {
  return (
    <PreviewPage
      page={WebsitePage.About}
      render={async (marks) => <AboutPage {...await loadAboutPage(draftSource)} marks={marks} />}
    />
  )
}
