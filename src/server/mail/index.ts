import 'server-only'
import { env } from '@/env'
import { MailDriver } from '@/enums/mail'
import type { Mailer } from '@/types/mail'
import { createResendMailer } from './resend'
import { createSmtpMailer } from './smtp'

function createMailer(): Mailer {
  // src/env.ts guarantees the driver's settings are present
  if (env.MAIL_DRIVER === MailDriver.Resend && env.RESEND_API_KEY) {
    return createResendMailer({ apiKey: env.RESEND_API_KEY, from: env.MAIL_FROM })
  }
  if (env.MAIL_DRIVER === MailDriver.Smtp && env.SMTP_HOST && env.SMTP_PORT) {
    return createSmtpMailer({ host: env.SMTP_HOST, port: env.SMTP_PORT, from: env.MAIL_FROM })
  }
  throw new Error(`Mail driver "${env.MAIL_DRIVER}" is missing its settings — see .env.example`)
}

let mailer: Mailer | undefined

/** The configured mailer (MAIL_DRIVER), created on first use. */
export function getMailer() {
  mailer ??= createMailer()
  return mailer
}
