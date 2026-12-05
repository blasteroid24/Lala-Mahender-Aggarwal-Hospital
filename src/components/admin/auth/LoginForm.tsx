'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormMessage } from '@/components/admin/FormMessage'
import { AUTH_COPY, AUTH_ERROR_MESSAGES, AUTH_SCREENS } from '@/constants/admin/auth'
import { AUTH_FORM_IDS } from '@/constants/admin/forms'
import { HTTP_STATUS } from '@/constants/auth'
import { AdminRoute, StatusTone } from '@/enums/admin'
import { queueAdminIntro } from '@/lib/admin-intro'
import { authClient } from '@/lib/auth-client'
import { signInSchema } from '@/schemas/admin-users'
import type { LoginFormProps, SignInValues } from '@/types/admin/auth'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

/** Email + password. Users with 2FA go on to the code screen; the error never says which part was wrong. */
export function LoginForm({ notice }: LoginFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({ resolver: zodResolver(signInSchema) })

  const onSubmit = handleSubmit(async (values) => {
    setError(null)
    const { data, error: signInError } = await authClient.signIn.email(values)
    if (signInError) {
      setError(
        signInError.status === HTTP_STATUS.tooManyRequests
          ? AUTH_ERROR_MESSAGES.tooManyAttempts
          : AUTH_ERROR_MESSAGES.signInFailed,
      )
      return
    }
    queueAdminIntro()
    router.replace('twoFactorRedirect' in data && data.twoFactorRedirect ? AdminRoute.TwoFactor : AdminRoute.Overview)
    router.refresh()
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {notice && !error && <FormMessage tone={StatusTone.Info}>{notice}</FormMessage>}
      {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
      <TextField
        id={AUTH_FORM_IDS.login.email}
        label={AUTH_COPY.email}
        type="email"
        autoComplete="email"
        registration={register('email')}
        error={errors.email?.message}
      />
      <TextField
        id={AUTH_FORM_IDS.login.password}
        label={AUTH_COPY.password}
        type="password"
        autoComplete="current-password"
        registration={register('password')}
        error={errors.password?.message}
      />
      <Link
        href={AdminRoute.ForgotPassword}
        className="-mt-2 self-end text-sm font-medium text-primary hover:underline"
      >
        {AUTH_COPY.forgotPassword}
      </Link>
      <SubmitButton isPending={isSubmitting}>{AUTH_SCREENS[AdminRoute.Login].submit}</SubmitButton>
    </form>
  )
}
