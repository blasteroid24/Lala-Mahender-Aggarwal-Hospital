'use client'

import { SettingCard } from '@/components/admin/content/SettingCard'
import { ImageField } from '@/components/admin/fields/ImageField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { FieldLegend, FieldSet } from '@/components/ui/field'
import { ABOUT_EDITOR as E, PAGE_HERO_FIELDS, SECTION_HEADING_FIELDS } from '@/constants/admin/editors'
import { AdminModule } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { AboutIntroPart } from '@/enums/editor'
import { aboutIntroSettingsSchema } from '@/schemas/settings'
import type { AboutIntroCardProps } from '@/types/admin/editors'
import { PageHeroFields } from './HeadingFields'

const MISSION_ROWS = 5
const groupCls = 'rounded-xl border border-glass-border bg-glass-1 p-4'

/** One part of the About page text. The whole setting is saved; parts not shown keep their values. */
export function AboutIntroCard({ intro, part, previews, canEdit }: AboutIntroCardProps) {
  const isTop = part === AboutIntroPart.Top
  return (
    <SettingCard
      settingKey={SettingKey.AboutIntro}
      title={E.parts[part].title}
      description={E.parts[part].description}
      value={intro}
      schema={aboutIntroSettingsSchema}
      canEdit={canEdit}
      isMain={isTop}
    >
      {isTop ? (
        <>
          <FieldSet className={groupCls}>
            <FieldLegend>{E.intro.hero}</FieldLegend>
            <PageHeroFields prefix="hero" />
          </FieldSet>
          <FieldSet className={groupCls}>
            <FieldLegend>{E.intro.mission}</FieldLegend>
            <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
              <TextInputField name="missionTitle" label={E.intro.missionTitle} />
              <TextInputField name="missionAccent" label={E.intro.missionAccent} hint={E.intro.missionAccentHint} />
            </div>
            <TextInputField name="missionBody" label={E.intro.missionBody} rows={MISSION_ROWS} />
            <div className="grid gap-4 md:grid-cols-2">
              <ImageField
                name="primaryImageId"
                label={E.intro.primaryImage}
                module={AdminModule.AboutPage}
                previews={previews}
              />
              <ImageField
                name="secondaryImageId"
                label={E.intro.secondaryImage}
                hint={E.intro.secondaryImageHint}
                module={AdminModule.AboutPage}
                previews={previews}
              />
            </div>
          </FieldSet>
        </>
      ) : (
        <>
          <TextInputField name={`${part}.eyebrow`} label={SECTION_HEADING_FIELDS.eyebrow} />
          <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
            <TextInputField name={`${part}.title`} label={PAGE_HERO_FIELDS.title} />
            <TextInputField
              name={`${part}.accent`}
              label={PAGE_HERO_FIELDS.accent}
              hint={PAGE_HERO_FIELDS.accentHint}
            />
          </div>
        </>
      )}
    </SettingCard>
  )
}
