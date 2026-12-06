'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormMessage } from '@/components/admin/FormMessage'
import { AUTH_COPY, AUTH_ERROR_MESSAGES, AUTH_SCREENS } from '@/constants/admin/auth'
import { AUTH_FORM_IDS } from '@/constants/admin/forms'
import { HTTP_STATUS } from '@/constants/auth'
import { AdminRoute, AdminSearchParam, LoginNotice, StatusTone } from '@/enums/admin'
import { authClient } from '@/lib/auth-client'
import { newPasswordFormSchema } from '@/schemas/admin-users'
import type { NewPasswordValues, TokenFormProps } from '@/types/admin/auth'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

/** New password from an emailed link. Better Auth signs the user out everywhere once it's saved. */
export function ResetPasswordForm({ token }: TokenFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordValues>({ resolver: zodResolver(newPasswordFormSchema) })

  const onSubmit = handleSubmit(async ({ password }) => {
    setError(null)
    const { error: resetError } = await authClient.resetPassword({ newPassword: password, token })
    if (resetError) {
      setError(
        resetError.status === HTTP_STATUS.tooManyRequests
          ? AUTH_ERROR_MESSAGES.tooManyAttempts
          : AUTH_ERROR_MESSAGES.resetLinkInvalid,
      )
      return
    }
    router.replace(`${AdminRoute.Login}?${AdminSearchParam.Notice}=${LoginNotice.PasswordReset}`)
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
      <TextField
        id={AUTH_FORM_IDS.reset.password}
        label={AUTH_COPY.newPassword}
        type="password"
        autoComplete="new-password"
        registration={register('password')}
        error={errors.password?.message}
        hint={AUTH_COPY.passwordHint}
      />
      <TextField
        id={AUTH_FORM_IDS.reset.confirmPassword}
        label={AUTH_COPY.confirmPassword}
        type="password"
        autoComplete="new-password"
        registration={register('confirmPassword')}
        error={errors.confirmPassword?.message}
      />
      <SubmitButton isPending={isSubmitting}>{AUTH_SCREENS[AdminRoute.ResetPassword].submit}</SubmitButton>
    </form>
  )
}
