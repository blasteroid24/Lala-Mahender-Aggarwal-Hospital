'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { FormMessage } from '@/components/admin/FormMessage'
import { AUTH_COPY, AUTH_ERROR_MESSAGES, AUTH_SCREENS, TWO_FACTOR_COPY } from '@/constants/admin/auth'
import { AUTH_FORM_IDS } from '@/constants/admin/forms'
import { HTTP_STATUS, TWO_FACTOR_EXPIRED_ERROR_CODE } from '@/constants/auth'
import { AdminRoute, StatusTone, TwoFactorCodeKind } from '@/enums/admin'
import { queueAdminIntro } from '@/lib/admin-intro'
import { authClient } from '@/lib/auth-client'
import { twoFactorCodeSchema } from '@/schemas/admin-users'
import type { TwoFactorCodeValues } from '@/types/admin/auth'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

const ERROR_BY_STATUS: Partial<Record<number, string>> = {
  [HTTP_STATUS.tooManyRequests]: AUTH_ERROR_MESSAGES.tooManyAttempts,
}

/** Second sign-in step: a code from the authenticator app, or a one-time backup code. */
export function TwoFactorForm() {
  const router = useRouter()
  const [kind, setKind] = useState(TwoFactorCodeKind.Authenticator)
  const [error, setError] = useState<string | null>(null)
  const [hasExpired, setHasExpired] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TwoFactorCodeValues>({ resolver: zodResolver(twoFactorCodeSchema) })
  const isBackup = kind === TwoFactorCodeKind.Backup

  const onSubmit = handleSubmit(async ({ code }) => {
    setError(null)
    const { error: verifyError } = isBackup
      ? await authClient.twoFactor.verifyBackupCode({ code })
      : await authClient.twoFactor.verifyTotp({ code })
    if (!verifyError) {
      queueAdminIntro()
      router.replace(AdminRoute.Overview)
      router.refresh()
      return
    }
    // The 10-minute window to finish sign-in has passed
    if (verifyError.code === TWO_FACTOR_EXPIRED_ERROR_CODE) setHasExpired(true)
    setError(ERROR_BY_STATUS[verifyError.status] ?? AUTH_ERROR_MESSAGES.invalidCode)
  })

  function switchKind() {
    setKind(isBackup ? TwoFactorCodeKind.Authenticator : TwoFactorCodeKind.Backup)
    setError(null)
    reset()
  }

  if (hasExpired) {
    return (
      <div className="flex flex-col gap-4">
        <FormMessage tone={StatusTone.Danger}>{AUTH_ERROR_MESSAGES.twoFactorExpired}</FormMessage>
        <Button nativeButton={false} render={<Link href={AdminRoute.Login} />}>
          {AUTH_COPY.backToSignIn}
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
      <TextField
        key={kind}
        id={AUTH_FORM_IDS.twoFactor.code}
        label={isBackup ? TWO_FACTOR_COPY.backupCode : TWO_FACTOR_COPY.code}
        type="text"
        autoComplete="one-time-code"
        registration={register('code')}
        error={errors.code?.message}
        hint={isBackup ? TWO_FACTOR_COPY.backupHint : undefined}
      />
      <SubmitButton isPending={isSubmitting}>{AUTH_SCREENS[AdminRoute.TwoFactor].submit}</SubmitButton>
      <Button type="button" variant="link" onClick={switchKind} className="self-center">
        {isBackup ? TWO_FACTOR_COPY.useApp : TWO_FACTOR_COPY.useBackup}
      </Button>
    </form>
  )
}
