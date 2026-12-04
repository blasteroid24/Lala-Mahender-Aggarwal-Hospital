/**
 * Server environment, validated once at startup (imported by next.config.ts) — the app refuses to start with a
 * missing or invalid variable. Relative imports only: next.config.ts loads this file without path aliases.
 */
import { z } from 'zod'
import { MailDriver } from './enums/mail'

const envSchema = z
  .object({
    DATABASE_URL: z.url(),

    /** SeaweedFS locally, the R2 endpoint in production. */
    S3_ENDPOINT: z.url(),
    S3_REGION: z.string().min(1),
    S3_BUCKET: z.string().min(1),
    S3_ACCESS_KEY_ID: z.string().min(1),
    S3_SECRET_ACCESS_KEY: z.string().min(1),
    /** Public base URL of the bucket, e.g. http://localhost:8333/lmah-media or https://cdn.<domain>. */
    MEDIA_PUBLIC_BASE_URL: z.url(),

    MAIL_DRIVER: z.enum(MailDriver),
    MAIL_FROM: z.string().min(1),
    SMTP_HOST: z.string().min(1).optional(),
    SMTP_PORT: z.coerce.number().int().positive().optional(),
    RESEND_API_KEY: z.string().min(1).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.MAIL_DRIVER === MailDriver.Smtp && (!value.SMTP_HOST || !value.SMTP_PORT)) {
      ctx.addIssue({ code: 'custom', path: ['SMTP_HOST'], message: 'SMTP_HOST and SMTP_PORT are required for smtp' })
    }
    if (value.MAIL_DRIVER === MailDriver.Resend && !value.RESEND_API_KEY) {
      ctx.addIssue({ code: 'custom', path: ['RESEND_API_KEY'], message: 'RESEND_API_KEY is required for resend' })
    }
  })

function parseEnv() {
  const result = envSchema.safeParse(process.env)
  if (result.success) return result.data
  const problems = result.error.issues.map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`).join('\n')
  throw new Error(`Invalid environment variables (see .env.example):\n${problems}`)
}

export const env = parseEnv()
export type Env = typeof env
