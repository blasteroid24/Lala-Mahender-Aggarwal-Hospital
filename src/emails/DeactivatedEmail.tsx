import { Text } from 'react-email'
import { EMAIL_COPY } from '@/constants/emails'
import type { DeactivatedEmailProps } from '@/types/emails'
import { EmailLayout } from './EmailLayout'

export function DeactivatedEmail({ hospitalName, baseUrl, changedBy }: DeactivatedEmailProps) {
  const copy = EMAIL_COPY.deactivated
  return (
    <EmailLayout hospitalName={hospitalName} baseUrl={baseUrl} preview={copy.preview} heading={copy.heading}>
      <Text style={{ fontSize: 15, lineHeight: '22px' }}>{copy.body(changedBy)}</Text>
    </EmailLayout>
  )
}
