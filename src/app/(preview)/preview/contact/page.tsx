import { ContactPage } from '@/components/pages/ContactPage'
import { PreviewPage } from '@/components/preview/PreviewPage'
import { WebsitePage } from '@/enums/website'
import { draftSource } from '@/server/content/draft'
import { loadContactPage } from '@/server/content/source'

export default function Page() {
  return (
    <PreviewPage
      page={WebsitePage.Contact}
      render={async (marks) => <ContactPage {...await loadContactPage(draftSource)} marks={marks} />}
    />
  )
}
