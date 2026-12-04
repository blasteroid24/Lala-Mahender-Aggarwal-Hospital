import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { PAGE_META } from '@/constants/seo'

export const metadata: Metadata = PAGE_META.contact

export default function Page() {
  return <ContactPage />
}
