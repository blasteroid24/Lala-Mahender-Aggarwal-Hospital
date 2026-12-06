'use client'

import { SettingCard } from '@/components/admin/content/SettingCard'
import { PAGE_INTRO_CARD } from '@/constants/admin/editors'
import { pageHeroSchema } from '@/schemas/fields'
import type { PageIntroCardProps } from '@/types/admin/editors'
import { PageHeroFields } from './HeadingFields'

/** Heading, highlighted words and intro at the top of the Specialities or Contact page. */
export function PageIntroCard({ settingKey, value, canEdit }: PageIntroCardProps) {
  return (
    <SettingCard
      settingKey={settingKey}
      title={PAGE_INTRO_CARD.title}
      description={PAGE_INTRO_CARD.description}
      value={value}
      schema={pageHeroSchema}
      canEdit={canEdit}
      isMain
    >
      <PageHeroFields />
    </SettingCard>
  )
}
