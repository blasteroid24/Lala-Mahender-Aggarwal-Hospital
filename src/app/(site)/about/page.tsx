import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/AboutPage'
import { PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getAboutValues, getMilestones } from '@/server/content/about'
import { getStats } from '@/server/content/home'
import { getAboutIntro, getSetting } from '@/server/content/settings'

export async function generateMetadata(): Promise<Metadata> {
  const intro = await getSetting(SettingKey.AboutIntro)
  return { ...PAGE_META.about, description: intro.hero.description }
}

export default async function Page() {
  const [intro, stats, values, milestones] = await Promise.all([
    getAboutIntro(),
    getStats(),
    getAboutValues(),
    getMilestones(),
  ])
  return <AboutPage intro={intro} stats={stats} values={values} milestones={milestones} />
}
