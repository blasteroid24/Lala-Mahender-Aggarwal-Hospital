import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/AboutPage'
import { PAGE_META } from '@/constants/seo'

export const metadata: Metadata = PAGE_META.about

export default function Page() {
  return <AboutPage />
}
