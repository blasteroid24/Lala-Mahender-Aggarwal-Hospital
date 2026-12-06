import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/AboutPage'
import { PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getSetting } from '@/server/content/settings'
import { liveSource, loadAboutPage } from '@/server/content/source'

export async function generateMetadata(): Promise<Metadata> {
  const intro = await getSetting(SettingKey.AboutIntro)
  return { ...PAGE_META.about, description: intro.hero.description }
}

export default async function Page() {
  return <AboutPage {...await loadAboutPage(liveSource)} />
}
