import { HomePage } from '@/components/pages/HomePage'
import { PreviewPage } from '@/components/preview/PreviewPage'
import { WebsitePage } from '@/enums/website'
import { draftSource } from '@/server/content/draft'
import { loadHomePage } from '@/server/content/source'

export default function Page() {
  return (
    <PreviewPage
      page={WebsitePage.Home}
      render={async (marks) => <HomePage data={await loadHomePage(draftSource)} marks={marks} />}
    />
  )
}
