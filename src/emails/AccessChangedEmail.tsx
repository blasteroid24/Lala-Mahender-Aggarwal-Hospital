import { Text } from 'react-email'
import { EMAIL_COPY } from '@/constants/emails'
import { AdminRoute } from '@/enums/admin'
import type { AccessChangedEmailProps } from '@/types/emails'
import { EmailButton } from './EmailButton'
import { EmailLayout } from './EmailLayout'

export function AccessChangedEmail({
  hospitalName,
  baseUrl,
  changedBy,
  roleLabel,
  editableSections,
}: AccessChangedEmailProps) {
  const copy = EMAIL_COPY.accessChanged
  return (
    <EmailLayout hospitalName={hospitalName} baseUrl={baseUrl} preview={copy.preview} heading={copy.heading}>
      <Text style={{ fontSize: 15, lineHeight: '22px' }}>{copy.body(changedBy, roleLabel)}</Text>
      <Text style={{ fontSize: 15, lineHeight: '22px' }}>
        {editableSections === null && copy.everything}
        {editableSections?.length === 0 && copy.nothing}
        {editableSections && editableSections.length > 0 && `${copy.canEdit} ${editableSections.join(', ')}.`}
      </Text>
      <EmailButton href={`${baseUrl}${AdminRoute.Overview}`}>{copy.action}</EmailButton>
    </EmailLayout>
  )
}
