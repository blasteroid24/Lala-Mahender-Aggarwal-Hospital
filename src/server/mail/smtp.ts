import 'server-only'
import nodemailer from 'nodemailer'
import type { Mailer } from '@/types/mail'

/** SMTP driver — used locally with Mailpit, which accepts any message without auth or TLS. */
export function createSmtpMailer(options: { host: string; port: number; from: string }): Mailer {
  const transport = nodemailer.createTransport({ host: options.host, port: options.port, secure: false })
  return {
    async send(message) {
      await transport.sendMail({ from: options.from, ...message })
    },
  }
}
