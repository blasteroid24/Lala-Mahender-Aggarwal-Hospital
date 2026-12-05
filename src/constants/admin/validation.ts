import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, TOTP_CODE_LENGTH } from '@/constants/auth'

export const INVITE_NAME_MIN_LENGTH = 2
export const INVITE_NAME_MAX_LENGTH = 80

export const VALIDATION_MESSAGES = {
  nameTooShort: 'Enter their full name.',
  nameTooLong: `Keep the name under ${INVITE_NAME_MAX_LENGTH} characters.`,
  email: 'Enter a valid email address.',
  password: 'Enter your password.',
  passwordTooShort: `Use at least ${PASSWORD_MIN_LENGTH} characters.`,
  passwordTooLong: `Use at most ${PASSWORD_MAX_LENGTH} characters.`,
  passwordsDiffer: 'The two passwords don’t match.',
  code: `Enter the ${TOTP_CODE_LENGTH}-digit code from your app.`,
  backupCode: 'Enter one of your backup codes.',
} as const
