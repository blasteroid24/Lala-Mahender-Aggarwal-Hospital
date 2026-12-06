'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { SelectField } from '@/components/admin/fields/SelectField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { LINK_ACTION_LABELS } from '@/constants/admin/editor'
import { HOME_EDITOR as E } from '@/constants/admin/editors'
import { LINK_ACTION_OPTIONS } from '@/constants/admin/options'
import { ContentEntity, LinkAction } from '@/enums/content'
import { quickLinkInputSchema } from '@/schemas/content'
import type { QuickLinksEditorProps } from '@/types/admin/editors'
import { QuickLinkHrefField } from './QuickLinkHrefField'

export function QuickLinksEditor({ items: quickLinks, canEdit }: QuickLinksEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.QuickLink}
      title={E.quickLinks.title}
      description={E.quickLinks.description}
      items={quickLinks}
      canEdit={canEdit}
      schema={quickLinkInputSchema}
      newValues={{ label: '', description: '', action: LinkAction.Call, href: '' }}
      summarize={(values) => ({
        title: values.label,
        subtitle: values.description || LINK_ACTION_LABELS[values.action],
      })}
      fields={
        <>
          <TextInputField name="label" label={E.quickLinks.label} />
          <TextInputField name="description" label={E.quickLinks.description_} hint={E.quickLinks.descriptionHint} />
          <SelectField name="action" label={E.quickLinks.action} options={LINK_ACTION_OPTIONS} />
          <QuickLinkHrefField />
        </>
      }
    />
  )
}
