import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/HomePage'
import { PAGE_META } from '@/constants/seo'
import { liveSource, loadHomePage } from '@/server/content/source'

export const metadata: Metadata = PAGE_META.home

export default async function Page() {
  return <HomePage data={await loadHomePage(liveSource)} />
}
