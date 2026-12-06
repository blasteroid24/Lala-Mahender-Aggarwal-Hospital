'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { ImageField } from '@/components/admin/fields/ImageField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { HOME_EDITOR as E } from '@/constants/admin/editors'
import { AdminModule } from '@/enums/admin'
import { ContentEntity } from '@/enums/content'
import { facilityInputSchema } from '@/schemas/content'
import type { FacilitiesEditorProps } from '@/types/admin/editors'

const DESCRIPTION_ROWS = 3

export function FacilitiesEditor({ items: facilities, previews, canEdit }: FacilitiesEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.Facility}
      title={E.facilities.title}
      description={E.facilities.description}
      items={facilities}
      canEdit={canEdit}
      schema={facilityInputSchema}
      isWide
      newValues={{ tag: '', title: '', description: '', imageId: null }}
      summarize={(values) => ({
        title: values.title,
        subtitle: `${values.tag} · ${values.description}`,
        thumbnail: values.imageId ? (previews[values.imageId] ?? null) : null,
      })}
      fields={
        <>
          <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
            <TextInputField name="tag" label={E.facilities.tag} hint={E.facilities.tagHint} />
            <TextInputField name="title" label={E.facilities.title_} />
          </div>
          <TextInputField name="description" label={E.facilities.description_} rows={DESCRIPTION_ROWS} />
          <ImageField name="imageId" label={E.facilities.image} module={AdminModule.HomeSections} previews={previews} />
        </>
      }
    />
  )
}
