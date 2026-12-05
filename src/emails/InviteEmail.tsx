import { Text } from 'react-email'
import { EMAIL_COLORS, EMAIL_COPY } from '@/constants/emails'
import type { InviteEmailProps } from '@/types/emails'
import { EmailButton } from './EmailButton'
import { EmailLayout } from './EmailLayout'

/** Invite link — also used, with different wording, for the first super admin (D-015). */
export function InviteEmail({ hospitalName, baseUrl, url, expiresAt, inviterName, roleLabel }: InviteEmailProps) {
  const copy = EMAIL_COPY.invite
  const isFirstAdmin = inviterName === null
  return (
    <EmailLayout
      hospitalName={hospitalName}
      baseUrl={baseUrl}
      preview={isFirstAdmin ? EMAIL_COPY.superAdmin.preview : copy.preview}
      heading={isFirstAdmin ? EMAIL_COPY.superAdmin.heading : copy.heading}
    >
      <Text style={{ fontSize: 15, lineHeight: '22px' }}>
        {isFirstAdmin ? EMAIL_COPY.superAdmin.body(hospitalName) : copy.body(inviterName, hospitalName, roleLabel)}
      </Text>
      <EmailButton href={url}>{copy.action}</EmailButton>
      <Text style={{ color: EMAIL_COLORS.muted, fontSize: 13 }}>{copy.expiry(expiresAt)}</Text>
      <Text style={{ color: EMAIL_COLORS.muted, fontSize: 13 }}>{copy.ignore}</Text>
    </EmailLayout>
  )
}
