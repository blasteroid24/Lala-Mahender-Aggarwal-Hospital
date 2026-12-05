'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { ABOUT_EDITOR as E } from '@/constants/admin/editors'
import { ContentEntity } from '@/enums/content'
import { milestoneInputSchema } from '@/schemas/content'
import type { MilestonesEditorProps } from '@/types/admin/editors'

const MILESTONE_ROWS = 2

export function MilestonesEditor({ items: milestones, canEdit }: MilestonesEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.Milestone}
      title={E.milestones.title}
      description={E.milestones.description}
      items={milestones}
      canEdit={canEdit}
      schema={milestoneInputSchema}
      newValues={{ year: '', text: '' }}
      summarize={(item) => ({ title: item.year, subtitle: item.text })}
      fields={
        <>
          <TextInputField name="year" label={E.milestones.year} hint={E.milestones.yearHint} />
          <TextInputField name="text" label={E.milestones.text} rows={MILESTONE_ROWS} />
        </>
      }
    />
  )
}
