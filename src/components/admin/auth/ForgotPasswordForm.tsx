'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormMessage } from '@/components/admin/FormMessage'
import { AUTH_COPY, AUTH_ERROR_MESSAGES, AUTH_SCREENS, FORGOT_PASSWORD_SENT } from '@/constants/admin/auth'
import { AUTH_FORM_IDS } from '@/constants/admin/forms'
import { HTTP_STATUS } from '@/constants/auth'
import { AdminRoute, StatusTone } from '@/enums/admin'
import { authClient } from '@/lib/auth-client'
import { forgotPasswordSchema } from '@/schemas/admin-users'
import type { ForgotPasswordValues } from '@/types/admin/auth'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

/** Always answers "check your email", whether or not the address has an account. */
export function ForgotPasswordForm() {
  const [isSent, setIsSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema) })

  const onSubmit = handleSubmit(async ({ email }) => {
    setError(null)
    const { error: requestError } = await authClient.requestPasswordReset({
      email,
      redirectTo: AdminRoute.ResetPassword,
    })
    if (requestError?.status === HTTP_STATUS.tooManyRequests) {
      setError(AUTH_ERROR_MESSAGES.tooManyAttempts)
      return
    }
    setIsSent(true)
  })

  if (isSent) {
    return (
      <FormMessage tone={StatusTone.Success}>
        <strong className="block">{FORGOT_PASSWORD_SENT.title}</strong>
        {FORGOT_PASSWORD_SENT.description}
      </FormMessage>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
      <TextField
        id={AUTH_FORM_IDS.forgot.email}
        label={AUTH_COPY.email}
        type="email"
        autoComplete="email"
        registration={register('email')}
        error={errors.email?.message}
      />
      <SubmitButton isPending={isSubmitting}>{AUTH_SCREENS[AdminRoute.ForgotPassword].submit}</SubmitButton>
    </form>
  )
}
