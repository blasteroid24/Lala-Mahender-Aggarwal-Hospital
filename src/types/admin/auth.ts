import type { HTMLInputTypeAttribute, ReactNode } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import type { z } from 'zod'
import type {
  acceptInviteSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  newPasswordFormSchema,
  passwordConfirmSchema,
  signInSchema,
  twoFactorCodeSchema,
} from '@/schemas/admin-users'
import type { RolePreset } from '@/enums/admin'
import type { PermissionMatrix } from '@/types/admin/permissions'

export type AuthScreenCopy = { title: string; description: string; submit: string }

export type AuthCardProps = Pick<AuthScreenCopy, 'title' | 'description'> & {
  children: ReactNode
  footer?: ReactNode
}

export type TextFieldProps = {
  id: string
  label: string
  type: HTMLInputTypeAttribute
  autoComplete: string
  registration: UseFormRegisterReturn
  error?: string
  hint?: string
}

export type LoginFormProps = { notice: string | null }

export type SuperAdminSetupProps = { email: string | null }

export type TokenFormProps = { token: string }

export type AcceptInviteFormProps = { token: string; name: string; email: string }

export type TwoFactorSetupProps = { issuer: string }

export type BackupCodesProps = { codes: string[] }

export type SubmitButtonProps = { isPending: boolean; children: ReactNode }

/** Query string as Next passes it to a page. */
export type SearchParams = Promise<Record<string, string | string[] | undefined>>

export type SearchParamsProps = { searchParams: SearchParams }

export type AuthProblemProps = { title: string; description: string; action: ReactNode }

/** The signed-in admin, re-read from the database on every request so permission changes apply at once. */
export type CurrentAdmin = {
  id: string
  name: string
  email: string
  role: RolePreset
  twoFactorEnabled: boolean
  permissions: PermissionMatrix
}

export type SignInValues = z.infer<typeof signInSchema>
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>
export type NewPasswordValues = z.infer<typeof newPasswordFormSchema>
export type AcceptInviteValues = z.infer<typeof acceptInviteSchema>
export type TwoFactorCodeValues = z.infer<typeof twoFactorCodeSchema>
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>

export type PasswordConfirmValues = z.infer<typeof passwordConfirmSchema>

/** What enabling 2FA returns: the otpauth:// URI for the QR code and the one-time backup codes. */
export type TwoFactorEnrolment = { totpUri: string; backupCodes: string[] }

export type ProfileScreenProps = {
  admin: Pick<CurrentAdmin, 'name' | 'email' | 'role' | 'twoFactorEnabled'>
  /** False for super admins when 2FA is required (production). */
  canDisableTwoFactor: boolean
}

export type TwoFactorCardProps = Pick<ProfileScreenProps, 'canDisableTwoFactor'> & { isEnabled: boolean }
