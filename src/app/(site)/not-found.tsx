import type { Metadata } from 'next'
import { NotFoundPage } from '@/components/pages/NotFoundPage'
import { PAGE_META } from '@/constants/seo'

export const metadata: Metadata = PAGE_META.notFound

/** For notFound() called inside a site page — the (site) layout already provides the header and footer. */
export default function SiteNotFound() {
  return <NotFoundPage />
}
