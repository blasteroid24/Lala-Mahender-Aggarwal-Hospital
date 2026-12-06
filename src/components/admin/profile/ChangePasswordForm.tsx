'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FormMessage } from '@/components/admin/FormMessage'
import { TextField } from '@/components/admin/auth/TextField'
import { AUTH_COPY, AUTH_ERROR_MESSAGES, PROFILE_COPY } from '@/constants/admin/auth'
import { PROFILE_FORM_IDS } from '@/constants/admin/forms'
import { StatusTone } from '@/enums/admin'
import { authClient } from '@/lib/auth-client'
import { changePasswordSchema } from '@/schemas/admin-users'
import type { ChangePasswordValues } from '@/types/admin/auth'

export function ChangePasswordForm() {
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordValues>({ resolver: zodResolver(changePasswordSchema) })

  const onSubmit = handleSubmit(async ({ currentPassword, password }) => {
    setError(null)
    const { error: changeError } = await authClient.changePassword({
      currentPassword,
      newPassword: password,
      revokeOtherSessions: true,
    })
    if (changeError) {
      setError(AUTH_ERROR_MESSAGES.wrongPassword)
      return
    }
    reset()
    toast.success(PROFILE_COPY.password.saved)
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-col gap-4">
      {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
      <TextField
        id={PROFILE_FORM_IDS.currentPassword}
        label={AUTH_COPY.currentPassword}
        type="password"
        autoComplete="current-password"
        registration={register('currentPassword')}
        error={errors.currentPassword?.message}
      />
      <TextField
        id={PROFILE_FORM_IDS.password}
        label={AUTH_COPY.newPassword}
        type="password"
        autoComplete="new-password"
        registration={register('password')}
        error={errors.password?.message}
        hint={AUTH_COPY.passwordHint}
      />
      <TextField
        id={PROFILE_FORM_IDS.confirmPassword}
        label={AUTH_COPY.confirmPassword}
        type="password"
        autoComplete="new-password"
        registration={register('confirmPassword')}
        error={errors.confirmPassword?.message}
      />
      <Button type="submit" className="self-start" disabled={isSubmitting} aria-busy={isSubmitting}>
        {PROFILE_COPY.password.submit}
      </Button>
    </form>
  )
}
