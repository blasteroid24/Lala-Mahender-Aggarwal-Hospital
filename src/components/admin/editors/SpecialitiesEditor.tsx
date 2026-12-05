'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { SPECIALITIES_EDITOR as E } from '@/constants/admin/editors'
import { SPECIALITY_GROUP_LABELS } from '@/constants/content'
import { ContentEntity, ContentIcon, SpecialityGroup } from '@/enums/content'
import { RichTextNode } from '@/enums/rich-text'
import { specialityInputSchema } from '@/schemas/content'
import type { SpecialitiesEditorProps } from '@/types/admin/editors'
import { SpecialityFields } from './SpecialityFields'

export function SpecialitiesEditor({ items, canEdit }: SpecialitiesEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.Speciality}
      title={E.title}
      description={E.description}
      items={items}
      canEdit={canEdit}
      schema={specialityInputSchema}
      isWide
      newValues={{
        name: '',
        slug: '',
        icon: ContentIcon.HeartPulse,
        group: SpecialityGroup.HeartBrain,
        summary: '',
        description: { type: RichTextNode.Doc, content: [] },
        highlights: [],
      }}
      summarize={(values) => ({
        title: values.name,
        subtitle: `${SPECIALITY_GROUP_LABELS[values.group]} · ${values.summary}`,
      })}
      fields={<SpecialityFields />}
    />
  )
}
