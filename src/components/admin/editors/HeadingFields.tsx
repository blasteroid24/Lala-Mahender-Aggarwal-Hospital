'use client'

import { TextInputField } from '@/components/admin/fields/TextInputField'
import { PAGE_HERO_FIELDS, SECTION_HEADING_FIELDS } from '@/constants/admin/editors'
import type { PageHeroFieldsProps, SectionHeadingFieldsProps } from '@/types/admin/editors'

const INTRO_ROWS = 2

const path = (prefix: string | undefined, field: string) => (prefix ? `${prefix}.${field}` : field)

/** Heading + highlighted words + intro of a page's top section. */
export function PageHeroFields({ prefix }: PageHeroFieldsProps) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        <TextInputField name={path(prefix, 'title')} label={PAGE_HERO_FIELDS.title} hint={PAGE_HERO_FIELDS.titleHint} />
        <TextInputField
          name={path(prefix, 'accent')}
          label={PAGE_HERO_FIELDS.accent}
          hint={PAGE_HERO_FIELDS.accentHint}
        />
      </div>
      <TextInputField
        name={path(prefix, 'description')}
        label={PAGE_HERO_FIELDS.description}
        hint={PAGE_HERO_FIELDS.descriptionHint}
        rows={INTRO_ROWS}
      />
    </>
  )
}

/** Small heading, title and intro above a homepage section. */
export function SectionHeadingFields({ prefix, hasEyebrow = true }: SectionHeadingFieldsProps) {
  return (
    <>
      {hasEyebrow && <TextInputField name={`${prefix}.eyebrow`} label={SECTION_HEADING_FIELDS.eyebrow} />}
      <TextInputField name={`${prefix}.title`} label={SECTION_HEADING_FIELDS.title} />
      <TextInputField name={`${prefix}.description`} label={SECTION_HEADING_FIELDS.description} rows={INTRO_ROWS} />
    </>
  )
}
