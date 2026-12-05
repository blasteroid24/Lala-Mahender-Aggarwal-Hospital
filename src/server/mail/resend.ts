import 'server-only'
import { Resend } from 'resend'
import type { Mailer } from '@/types/mail'

/** Resend driver — production (D-018). The sending domain needs SPF/DKIM records (D-030). */
export function createResendMailer(options: { apiKey: string; from: string }): Mailer {
  const resend = new Resend(options.apiKey)
  return {
    async send(message) {
      const { error } = await resend.emails.send({ from: options.from, ...message })
      if (error) throw new Error(`Resend could not send "${message.subject}": ${error.message}`)
    },
  }
}
