'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { SelectField } from '@/components/admin/fields/SelectField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { ICON_CARD_FIELDS } from '@/constants/admin/editors'
import { ICON_OPTIONS } from '@/constants/admin/options'
import { ContentIcon } from '@/enums/content'
import { iconCardInputSchema } from '@/schemas/content'
import type { IconCardEditorProps } from '@/types/admin/editors'

const DESCRIPTION_ROWS = 3

/** Lists of icon + title + description cards (quality points, About values). */
export function IconCardEditor({ entity, title, description, items, canEdit }: IconCardEditorProps) {
  return (
    <ListEditor
      entity={entity}
      title={title}
      description={description}
      items={items}
      canEdit={canEdit}
      schema={iconCardInputSchema}
      newValues={{ icon: ContentIcon.Award, title: '', description: '' }}
      summarize={(values) => ({ title: values.title, subtitle: values.description })}
      fields={
        <>
          <SelectField name="icon" label={ICON_CARD_FIELDS.icon} options={ICON_OPTIONS} />
          <TextInputField name="title" label={ICON_CARD_FIELDS.title} />
          <TextInputField name="description" label={ICON_CARD_FIELDS.description} rows={DESCRIPTION_ROWS} />
        </>
      }
    />
  )
}
