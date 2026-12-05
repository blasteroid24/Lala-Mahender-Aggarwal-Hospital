import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { contactLinks } from '@/lib/contact'
import { getSetting, getSiteSettings } from '@/server/content/settings'

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getSetting(SettingKey.ContactHero)
  return { ...PAGE_META.contact, description: hero.description }
}

export default async function Page() {
  const [{ contact, hours }, hero] = await Promise.all([getSiteSettings(), getSetting(SettingKey.ContactHero)])
  return <ContactPage contact={contact} hours={hours} links={contactLinks(contact)} hero={hero} />
}
