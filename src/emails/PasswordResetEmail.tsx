import { Text } from 'react-email'
import { EMAIL_COLORS, EMAIL_COPY } from '@/constants/emails'
import type { PasswordResetEmailProps } from '@/types/emails'
import { EmailButton } from './EmailButton'
import { EmailLayout } from './EmailLayout'

export function PasswordResetEmail({ hospitalName, baseUrl, url }: PasswordResetEmailProps) {
  const copy = EMAIL_COPY.passwordReset
  return (
    <EmailLayout hospitalName={hospitalName} baseUrl={baseUrl} preview={copy.preview} heading={copy.heading}>
      <Text style={{ fontSize: 15, lineHeight: '22px' }}>{copy.body}</Text>
      <EmailButton href={url}>{copy.action}</EmailButton>
      <Text style={{ color: EMAIL_COLORS.muted, fontSize: 13 }}>{copy.expiry}</Text>
      <Text style={{ color: EMAIL_COLORS.muted, fontSize: 13 }}>{copy.ignore}</Text>
    </EmailLayout>
  )
}
