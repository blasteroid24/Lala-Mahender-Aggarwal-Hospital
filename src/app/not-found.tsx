import type { Metadata } from 'next'
import { NotFoundContent } from '@/components/pages/NotFoundContent'
import { PAGE_META } from '@/constants/seo'
import SiteLayout from './(site)/layout'

export const metadata: Metadata = PAGE_META.notFound

/** For URLs that match no route — rendered outside the (site) layout, so it adds the site chrome itself. */
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundContent />
    </SiteLayout>
  )
}
