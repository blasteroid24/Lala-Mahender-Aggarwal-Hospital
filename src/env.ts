/**
 * Server environment, validated once at startup (imported by next.config.ts) — the app refuses to start with a
 * missing or invalid variable. Relative imports only: next.config.ts loads this file without path aliases.
 */
import { z } from 'zod'
import { LOCAL_DATABASE_HOSTS } from './constants/app-env'
import { AUTH_SECRET_MIN_LENGTH } from './constants/auth'
import { AppEnv } from './enums/app-env'
import { MailDriver } from './enums/mail'

const envSchema = z
  .object({
    /** development = your machine (2FA skipped, CLI admin creation); unset or production = everything on. */
    APP_ENV: z.enum(AppEnv).default(AppEnv.Production),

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

    /** Signs session cookies. Generate with `openssl rand -base64 32`; never reuse the local value in production. */
    BETTER_AUTH_SECRET: z.string().min(AUTH_SECRET_MIN_LENGTH),
    /** Public origin of the admin panel — links in invite and reset emails start with it. */
    BETTER_AUTH_URL: z.url(),
    /** Public origin of the website: canonical URLs, sitemap.xml, robots.txt and Open Graph links start with it. */
    NEXT_PUBLIC_SITE_URL: z.url({ protocol: /^https?$/ }),
    /** Google Search Console's HTML-tag verification code (only the content value); not needed with DNS verification. */
    GOOGLE_SITE_VERIFICATION: z
      .string()
      .optional()
      .transform((value) => value || undefined),
    /** While no super admin exists, the login page can email a set-up link to this address only (D-015). */
    SUPER_ADMIN_EMAIL: z
      .union([z.email(), z.literal('')])
      .optional()
      .transform((value) => value || undefined),
  })
  .superRefine((value, ctx) => {
    if (value.APP_ENV === AppEnv.Development && !LOCAL_DATABASE_HOSTS.includes(new URL(value.DATABASE_URL).hostname)) {
      ctx.addIssue({
        code: 'custom',
        path: ['APP_ENV'],
        message: 'APP_ENV=development is only allowed with a local DATABASE_URL (it turns off 2FA)',
      })
    }
    if (
      value.APP_ENV === AppEnv.Production &&
      LOCAL_DATABASE_HOSTS.includes(new URL(value.NEXT_PUBLIC_SITE_URL).hostname)
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['NEXT_PUBLIC_SITE_URL'],
        message: 'set the real domain in production, or Google is sent localhost links in the sitemap',
      })
    }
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
