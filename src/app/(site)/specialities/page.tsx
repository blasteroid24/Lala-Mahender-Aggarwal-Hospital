import type { Metadata } from 'next'
import { SpecialitiesPage } from '@/components/pages/SpecialitiesPage'
import { PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getSetting } from '@/server/content/settings'
import { getSpecialities } from '@/server/content/specialities'

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getSetting(SettingKey.SpecialitiesHero)
  return { ...PAGE_META.specialities, description: hero.description }
}

export default async function Page() {
  const [specialities, contact, hero] = await Promise.all([
    getSpecialities(),
    getSetting(SettingKey.Contact),
    getSetting(SettingKey.SpecialitiesHero),
  ])
  return <SpecialitiesPage specialities={specialities} whatsapp={contact.whatsapp} hero={hero} />
}
