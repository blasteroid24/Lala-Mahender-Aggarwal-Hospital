import { z } from 'zod'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '@/constants/auth'
import { INVITE_NAME_MAX_LENGTH, INVITE_NAME_MIN_LENGTH, VALIDATION_MESSAGES } from '@/constants/admin/validation'
import { AccessLevel, AdminModule, RolePreset } from '@/enums/admin'

export const personNameSchema = z
  .string()
  .trim()
  .min(INVITE_NAME_MIN_LENGTH, VALIDATION_MESSAGES.nameTooShort)
  .max(INVITE_NAME_MAX_LENGTH, VALIDATION_MESSAGES.nameTooLong)

/** Emails are compared lower-case everywhere (Better Auth lower-cases them on sign-in). */
export const emailSchema = z.string().trim().toLowerCase().pipe(z.email(VALIDATION_MESSAGES.email))

export const newPasswordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, VALIDATION_MESSAGES.passwordTooShort)
  .max(PASSWORD_MAX_LENGTH, VALIDATION_MESSAGES.passwordTooLong)

/** Every module must be present — a partial matrix is rejected. */
export const permissionMatrixSchema = z.record(z.enum(AdminModule), z.enum(AccessLevel))

/** Invite dialog and the inviteUser action. */
export const inviteUserSchema = z.object({
  name: personNameSchema,
  email: emailSchema,
  role: z.enum(RolePreset),
  permissions: permissionMatrixSchema,
})

/** Edit-access dialog and the updateUserAccess action. */
export const updateUserAccessSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(RolePreset),
  permissions: permissionMatrixSchema,
})

export const userIdSchema = z.object({ userId: z.string().min(1) })

/** Accept-invite form. */
export const acceptInviteSchema = z
  .object({
    token: z.string().min(1),
    name: personNameSchema,
    password: newPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: VALIDATION_MESSAGES.passwordsDiffer,
  })

/** Reset-password and change-password forms (the server checks the same rules again in Better Auth). */
export const newPasswordFormSchema = z
  .object({ password: newPasswordSchema, confirmPassword: z.string() })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: VALIDATION_MESSAGES.passwordsDiffer,
  })

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, VALIDATION_MESSAGES.password),
})

export const forgotPasswordSchema = z.object({ email: emailSchema })

/** Authenticator code (6 digits) or a backup code — the form decides which one it expects. */
export const twoFactorCodeSchema = z.object({ code: z.string().trim().min(1, VALIDATION_MESSAGES.code) })

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, VALIDATION_MESSAGES.password),
    password: newPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: VALIDATION_MESSAGES.passwordsDiffer,
  })

/** Confirms the current password before turning 2FA on or off. */
export const passwordConfirmSchema = z.object({ password: z.string().min(1, VALIDATION_MESSAGES.password) })
