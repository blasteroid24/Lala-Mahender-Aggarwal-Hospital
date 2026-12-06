export type MailMessage = {
  to: string
  subject: string
  html: string
  text: string
}

/** Every mail driver (smtp now, resend in stage 4) implements this. */
export type Mailer = {
  send: (message: MailMessage) => Promise<void>
}
