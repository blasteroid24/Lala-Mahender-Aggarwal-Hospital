import 'server-only'
import type { ReactElement } from 'react'
import { render } from 'react-email'
import { AccessChangedEmail } from '@/emails/AccessChangedEmail'
import { DeactivatedEmail } from '@/emails/DeactivatedEmail'
import { InviteEmail } from '@/emails/InviteEmail'
import { PasswordResetEmail } from '@/emails/PasswordResetEmail'
import { EMAIL_COPY } from '@/constants/emails'
import { env } from '@/env'
import { getMailer } from '@/server/mail'
import type { AccessChangedEmailProps, DeactivatedEmailProps, EmailBrand, InviteEmailProps } from '@/types/emails'

type WithoutBrand<T> = Omit<T, keyof EmailBrand>

async function sendEmail(to: string, subject: string, email: ReactElement) {
  const [html, text] = await Promise.all([render(email), render(email, { plainText: true })])
  await getMailer().send({ to, subject, html, text })
}

const brand = (hospitalName: string): EmailBrand => ({ hospitalName, baseUrl: env.BETTER_AUTH_URL })

/** Invite or first-super-admin link (inviterName null). */
export async function sendInviteEmail(to: string, hospitalName: string, props: WithoutBrand<InviteEmailProps>) {
  const subject =
    props.inviterName === null ? EMAIL_COPY.superAdmin.subject(hospitalName) : EMAIL_COPY.invite.subject(hospitalName)
  await sendEmail(to, subject, <InviteEmail {...brand(hospitalName)} {...props} />)
}

export async function sendPasswordResetEmail(to: string, hospitalName: string, url: string) {
  await sendEmail(
    to,
    EMAIL_COPY.passwordReset.subject(hospitalName),
    <PasswordResetEmail {...brand(hospitalName)} url={url} />,
  )
}

export async function sendAccessChangedEmail(
  to: string,
  hospitalName: string,
  props: WithoutBrand<AccessChangedEmailProps>,
) {
  await sendEmail(
    to,
    EMAIL_COPY.accessChanged.subject(hospitalName),
    <AccessChangedEmail {...brand(hospitalName)} {...props} />,
  )
}

export async function sendDeactivatedEmail(
  to: string,
  hospitalName: string,
  props: WithoutBrand<DeactivatedEmailProps>,
) {
  await sendEmail(
    to,
    EMAIL_COPY.deactivated.subject(hospitalName),
    <DeactivatedEmail {...brand(hospitalName)} {...props} />,
  )
}
