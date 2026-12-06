'use client'

import { useFormContext, useWatch } from 'react-hook-form'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { HOME_EDITOR as E } from '@/constants/admin/editors'
import { LinkAction } from '@/enums/content'

/** The page field only matters for "Go to a page on this site". */
export function QuickLinkHrefField() {
  const { control } = useFormContext()
  const action = useWatch({ control, name: 'action' })
  if (action !== LinkAction.InternalLink) return null
  return <TextInputField name="href" label={E.quickLinks.href} hint={E.quickLinks.hrefHint} />
}
