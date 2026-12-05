'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FormMessage } from '@/components/admin/FormMessage'
import { StatusPill } from '@/components/admin/StatusPill'
import { TextField } from '@/components/admin/auth/TextField'
import { AUTH_COPY, AUTH_ERROR_MESSAGES, PROFILE_COPY } from '@/constants/admin/auth'
import { PROFILE_FORM_IDS } from '@/constants/admin/forms'
import { AdminRoute, StatusTone } from '@/enums/admin'
import { authClient } from '@/lib/auth-client'
import { passwordConfirmSchema } from '@/schemas/admin-users'
import type { PasswordConfirmValues, TwoFactorCardProps } from '@/types/admin/auth'

/** 2FA status with a way to turn it on (enrolment page) or off (password check). */
export function TwoFactorCard({ isEnabled, canDisableTwoFactor }: TwoFactorCardProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PasswordConfirmValues>({ resolver: zodResolver(passwordConfirmSchema) })

  const onDisable = handleSubmit(async ({ password }) => {
    setError(null)
    const { error: disableError } = await authClient.twoFactor.disable({ password })
    if (disableError) {
      setError(AUTH_ERROR_MESSAGES.wrongPassword)
      return
    }
    toast.success(PROFILE_COPY.twoFactor.turnedOff)
    router.refresh()
  })

  return (
    <div className="flex flex-col gap-4">
      <p className="flex flex-wrap items-center gap-2 text-sm">
        <StatusPill tone={isEnabled ? StatusTone.Success : StatusTone.Warning}>
          {isEnabled ? PROFILE_COPY.twoFactor.statusOn : PROFILE_COPY.twoFactor.statusOff}
        </StatusPill>
        {isEnabled ? PROFILE_COPY.twoFactor.on : PROFILE_COPY.twoFactor.off}
      </p>
      {!isEnabled && (
        <Button className="self-start" nativeButton={false} render={<Link href={AdminRoute.TwoFactorSetup} />}>
          {PROFILE_COPY.twoFactor.turnOn}
        </Button>
      )}
      {isEnabled && !canDisableTwoFactor && (
        <p className="text-sm text-muted-foreground">{PROFILE_COPY.twoFactor.required}</p>
      )}
      {isEnabled && canDisableTwoFactor && (
        <form onSubmit={onDisable} noValidate className="flex max-w-md flex-col gap-4">
          {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
          <TextField
            id={PROFILE_FORM_IDS.twoFactorPassword}
            label={AUTH_COPY.currentPassword}
            type="password"
            autoComplete="current-password"
            registration={register('password')}
            error={errors.password?.message}
          />
          <Button
            type="submit"
            variant="outline"
            className="self-start"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {PROFILE_COPY.twoFactor.turnOff}
          </Button>
        </form>
      )}
    </div>
  )
}
