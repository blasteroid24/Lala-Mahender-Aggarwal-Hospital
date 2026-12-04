import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { PAGE_META } from '@/constants/seo'
import { contactLinks } from '@/lib/contact'
import { getSiteSettings } from '@/server/content/settings'

export const metadata: Metadata = PAGE_META.contact

export default async function Page() {
  const { contact, hours } = await getSiteSettings()
  return <ContactPage contact={contact} hours={hours} links={contactLinks(contact)} />
}
