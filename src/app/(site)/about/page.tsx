import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/AboutPage'
import { aboutDescription, PAGE_META } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getAboutValues, getMilestones } from '@/server/content/about'
import { getStats } from '@/server/content/home'
import { getAboutIntro, getSetting } from '@/server/content/settings'

export async function generateMetadata(): Promise<Metadata> {
  const branding = await getSetting(SettingKey.Branding)
  return { ...PAGE_META.about, description: aboutDescription(branding.name) }
}

export default async function Page() {
  const [branding, intro, stats, values, milestones] = await Promise.all([
    getSetting(SettingKey.Branding),
    getAboutIntro(),
    getStats(),
    getAboutValues(),
    getMilestones(),
  ])
  return <AboutPage branding={branding} intro={intro} stats={stats} values={values} milestones={milestones} />
}
