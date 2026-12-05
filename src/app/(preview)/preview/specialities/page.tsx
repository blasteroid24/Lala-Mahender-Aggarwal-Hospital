import { SpecialitiesPage } from '@/components/pages/SpecialitiesPage'
import { PreviewPage } from '@/components/preview/PreviewPage'
import { WebsitePage } from '@/enums/website'
import { draftSource } from '@/server/content/draft'
import { loadSpecialitiesPage } from '@/server/content/source'

export default function Page() {
  return (
    <PreviewPage
      page={WebsitePage.Specialities}
      render={async (marks) => <SpecialitiesPage {...await loadSpecialitiesPage(draftSource)} marks={marks} />}
    />
  )
}
