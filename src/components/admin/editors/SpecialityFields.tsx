'use client'

import { useEffect } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { RichTextField } from '@/components/admin/fields/RichTextField'
import { SelectField } from '@/components/admin/fields/SelectField'
import { StringListField } from '@/components/admin/fields/StringListField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { LIST_FIELD_COPY } from '@/constants/admin/editor'
import { SPECIALITIES_EDITOR as E } from '@/constants/admin/editors'
import { ICON_OPTIONS, SPECIALITY_GROUP_OPTIONS } from '@/constants/admin/options'
import { SPECIALITY_HIGHLIGHTS_MAX } from '@/constants/content'
import { toSlug } from '@/lib/slug'

const SUMMARY_ROWS = 2

export function SpecialityFields() {
  const { control, setValue, getFieldState, formState } = useFormContext()
  const name: string = useWatch({ control, name: 'name' }) ?? ''
  // A new speciality's web address follows its name until someone edits the address
  const isNew = !formState.defaultValues?.slug
  useEffect(() => {
    if (isNew && !getFieldState('slug').isDirty) setValue('slug', toSlug(name))
  }, [isNew, name, getFieldState, setValue])

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInputField name="name" label={E.name} />
        <TextInputField name="slug" label={E.slug} hint={E.slugHint} />
        <SelectField name="icon" label={E.icon} options={ICON_OPTIONS} />
        <SelectField name="group" label={E.group} options={SPECIALITY_GROUP_OPTIONS} />
      </div>
      <TextInputField name="summary" label={E.summary} hint={E.summaryHint} rows={SUMMARY_ROWS} />
      <RichTextField name="description" label={E.descriptionField} hint={E.descriptionHint} />
      <StringListField
        name="highlights"
        label={E.highlights}
        hint={E.highlightsHint}
        max={SPECIALITY_HIGHLIGHTS_MAX}
        itemLabel={LIST_FIELD_COPY.highlight}
        addLabel={LIST_FIELD_COPY.addHighlight}
      />
    </>
  )
}
