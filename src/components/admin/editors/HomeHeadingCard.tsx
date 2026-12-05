'use client'

import { SettingCard } from '@/components/admin/content/SettingCard'
import { HOME_EDITOR } from '@/constants/admin/editors'
import { SettingKey } from '@/enums/content'
import { HomeHeadingPart } from '@/enums/editor'
import { homeHeadingsSettingsSchema } from '@/schemas/settings'
import type { HomeHeadingCardProps } from '@/types/admin/editors'
import { SectionHeadingFields } from './HeadingFields'

/** The heading above one homepage section (the rest of the headings setting is kept as it is). */
export function HomeHeadingCard({ headings, part, canEdit }: HomeHeadingCardProps) {
  return (
    <SettingCard
      settingKey={SettingKey.HomeHeadings}
      title={HOME_EDITOR.heading.title}
      description={HOME_EDITOR.heading.description}
      value={headings}
      schema={homeHeadingsSettingsSchema}
      canEdit={canEdit}
    >
      <SectionHeadingFields prefix={part} hasEyebrow={part !== HomeHeadingPart.Quality} />
    </SettingCard>
  )
}
