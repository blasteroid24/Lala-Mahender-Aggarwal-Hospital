import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getSetting } from '@/server/content/settings'
import { liveSource, loadContactPage } from '@/server/content/source'

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getSetting(SettingKey.ContactHero)
  return { ...PAGE_META.contact, description: hero.description }
}

export default async function Page() {
  return <ContactPage {...await loadContactPage(liveSource)} />
}
