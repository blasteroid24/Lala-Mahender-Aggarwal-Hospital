'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { NumberField } from '@/components/admin/fields/NumberField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { HOME_EDITOR as E } from '@/constants/admin/editors'
import { STAT_VALUE_MAX } from '@/constants/content'
import { ContentEntity } from '@/enums/content'
import { statInputSchema } from '@/schemas/content'
import type { StatsEditorProps } from '@/types/admin/editors'

export function StatsEditor({ items: stats, canEdit }: StatsEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.Stat}
      title={E.stats.title}
      description={E.stats.description}
      items={stats}
      canEdit={canEdit}
      schema={statInputSchema}
      newValues={{ value: 0, suffix: '', label: '' }}
      summarize={(values) => ({ title: `${values.value}${values.suffix}`, subtitle: values.label })}
      fields={
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField name="value" label={E.stats.value} min={0} max={STAT_VALUE_MAX} />
            <TextInputField name="suffix" label={E.stats.suffix} hint={E.stats.suffixHint} />
          </div>
          <TextInputField name="label" label={E.stats.label} />
        </>
      }
    />
  )
}
