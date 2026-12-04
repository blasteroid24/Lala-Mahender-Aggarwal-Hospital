/** Which mail transport the app uses (env MAIL_DRIVER). */
export enum MailDriver {
  /** Local: Mailpit catches every message at http://localhost:8025. */
  Smtp = 'smtp',
  /** Production — driver added in stage 4. */
  Resend = 'resend',
}
