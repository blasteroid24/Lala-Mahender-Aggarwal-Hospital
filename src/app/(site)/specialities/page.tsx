import type { Metadata } from 'next'
import { SpecialitiesPage } from '@/components/pages/SpecialitiesPage'
import { PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getSetting } from '@/server/content/settings'
import { getSpecialities } from '@/server/content/specialities'

export const metadata: Metadata = PAGE_META.specialities

export default async function Page() {
  const [specialities, contact] = await Promise.all([getSpecialities(), getSetting(SettingKey.Contact)])
  return <SpecialitiesPage specialities={specialities} whatsapp={contact.whatsapp} />
}
