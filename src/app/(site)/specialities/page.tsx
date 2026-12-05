import type { Metadata } from 'next'
import { SpecialitiesPage } from '@/components/pages/SpecialitiesPage'
import { PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getSetting } from '@/server/content/settings'
import { liveSource, loadSpecialitiesPage } from '@/server/content/source'

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getSetting(SettingKey.SpecialitiesHero)
  return { ...PAGE_META.specialities, description: hero.description }
}

export default async function Page() {
  return <SpecialitiesPage {...await loadSpecialitiesPage(liveSource)} />
}
