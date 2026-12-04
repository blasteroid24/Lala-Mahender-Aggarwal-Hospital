import 'server-only'
import { env } from '@/env'
import { MailDriver } from '@/enums/mail'
import type { Mailer } from '@/types/mail'
import { createSmtpMailer } from './smtp'

function createMailer(): Mailer {
  if (env.MAIL_DRIVER === MailDriver.Smtp && env.SMTP_HOST && env.SMTP_PORT) {
    return createSmtpMailer({ host: env.SMTP_HOST, port: env.SMTP_PORT, from: env.MAIL_FROM })
  }
  throw new Error(`Mail driver "${env.MAIL_DRIVER}" is not available yet (the Resend driver arrives in stage 4)`)
}

let mailer: Mailer | undefined

/** The configured mailer (MAIL_DRIVER), created on first use. */
export function getMailer() {
  mailer ??= createMailer()
  return mailer
}
