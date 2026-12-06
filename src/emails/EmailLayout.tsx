import { Body, Container, Head, Heading, Hr, Html, Img, Preview, Section, Text } from 'react-email'
import { SITE_LANGUAGE } from '@/constants/seo'
import {
  EMAIL_COLORS,
  EMAIL_COPY,
  EMAIL_FONT_STACK,
  EMAIL_LOGO_PATH,
  EMAIL_LOGO_SIZE_PX,
  EMAIL_MAX_WIDTH_PX,
} from '@/constants/emails'
import type { EmailLayoutProps } from '@/types/emails'

/** Plain, readable frame for every email: logo + hospital name, a white card, a short footer. */
export function EmailLayout({ hospitalName, baseUrl, preview, heading, children }: EmailLayoutProps) {
  return (
    <Html lang={SITE_LANGUAGE}>
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{ backgroundColor: EMAIL_COLORS.background, color: EMAIL_COLORS.text, fontFamily: EMAIL_FONT_STACK }}
      >
        <Container style={{ maxWidth: EMAIL_MAX_WIDTH_PX, padding: '32px 16px' }}>
          <Section style={{ paddingBottom: 16 }}>
            <Img
              src={`${baseUrl}${EMAIL_LOGO_PATH}`}
              width={EMAIL_LOGO_SIZE_PX}
              height={EMAIL_LOGO_SIZE_PX}
              alt=""
              style={{ display: 'inline-block', verticalAlign: 'middle', borderRadius: 8 }}
            />
            <Text style={{ display: 'inline-block', margin: '0 0 0 12px', fontSize: 18, fontWeight: 700 }}>
              {hospitalName}
            </Text>
          </Section>
          <Section
            style={{
              backgroundColor: EMAIL_COLORS.card,
              border: `1px solid ${EMAIL_COLORS.border}`,
              borderRadius: 12,
              padding: '24px 28px',
            }}
          >
            <Heading as="h1" style={{ fontSize: 22, margin: '0 0 12px' }}>
              {heading}
            </Heading>
            {children}
          </Section>
          <Hr style={{ borderColor: EMAIL_COLORS.border, margin: '24px 0 12px' }} />
          <Text style={{ color: EMAIL_COLORS.muted, fontSize: 12, margin: 0 }}>{EMAIL_COPY.footer(hospitalName)}</Text>
        </Container>
      </Body>
    </Html>
  )
}
