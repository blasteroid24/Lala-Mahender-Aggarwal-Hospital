import { Button, Link, Text } from 'react-email'
import { EMAIL_COLORS } from '@/constants/emails'
import type { EmailButtonProps } from '@/types/emails'

/** Main call to action, with the raw link underneath for clients that block buttons. */
export function EmailButton({ href, children }: EmailButtonProps) {
  return (
    <>
      <Button
        href={href}
        style={{
          backgroundColor: EMAIL_COLORS.button,
          color: EMAIL_COLORS.buttonText,
          borderRadius: 8,
          padding: '12px 20px',
          fontWeight: 600,
          fontSize: 15,
          margin: '8px 0 16px',
        }}
      >
        {children}
      </Button>
      <Text style={{ color: EMAIL_COLORS.muted, fontSize: 12, wordBreak: 'break-all', margin: '0 0 16px' }}>
        <Link href={href} style={{ color: EMAIL_COLORS.muted }}>
          {href}
        </Link>
      </Text>
    </>
  )
}
