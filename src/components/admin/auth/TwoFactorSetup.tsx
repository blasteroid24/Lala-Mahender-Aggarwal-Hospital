'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import QRCode from 'react-qr-code'
import { FormMessage } from '@/components/admin/FormMessage'
import { AUTH_COPY, AUTH_ERROR_MESSAGES, TWO_FACTOR_COPY } from '@/constants/admin/auth'
import { AUTH_FORM_IDS } from '@/constants/admin/forms'
import { TOTP_QR_SIZE_PX, TOTP_SECRET_PARAM } from '@/constants/auth'
import { AdminRoute, StatusTone } from '@/enums/admin'
import { queueAdminIntro } from '@/lib/admin-intro'
import { authClient } from '@/lib/auth-client'
import { passwordConfirmSchema, twoFactorCodeSchema } from '@/schemas/admin-users'
import type {
  PasswordConfirmValues,
  TwoFactorCodeValues,
  TwoFactorEnrolment,
  TwoFactorSetupProps,
} from '@/types/admin/auth'
import { BackupCodes } from './BackupCodes'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

/** Step 1 confirms the password; step 2 shows the QR code and backup codes and checks the first code. */
export function TwoFactorSetup({ issuer }: TwoFactorSetupProps) {
  const router = useRouter()
  const [enrolment, setEnrolment] = useState<TwoFactorEnrolment | null>(null)
  const [error, setError] = useState<string | null>(null)
  const passwordForm = useForm<PasswordConfirmValues>({ resolver: zodResolver(passwordConfirmSchema) })
  const codeForm = useForm<TwoFactorCodeValues>({ resolver: zodResolver(twoFactorCodeSchema) })

  const onPassword = passwordForm.handleSubmit(async ({ password }) => {
    setError(null)
    const { data, error: enableError } = await authClient.twoFactor.enable({ password, issuer })
    // TOTP is the only method enabled, so a successful response always carries the URI and backup codes
    if (enableError || !data || !('totpURI' in data)) {
      setError(AUTH_ERROR_MESSAGES.wrongPassword)
      return
    }
    setEnrolment({ totpUri: data.totpURI, backupCodes: data.backupCodes })
  })

  const onCode = codeForm.handleSubmit(async ({ code }) => {
    setError(null)
    const { error: verifyError } = await authClient.twoFactor.verifyTotp({ code })
    if (verifyError) {
      setError(AUTH_ERROR_MESSAGES.invalidCode)
      return
    }
    queueAdminIntro()
    router.replace(AdminRoute.Overview)
    router.refresh()
  })

  if (!enrolment) {
    return (
      <form onSubmit={onPassword} noValidate className="flex flex-col gap-5">
        <p className="text-sm text-muted-foreground">{TWO_FACTOR_COPY.setup.passwordStep}</p>
        {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
        <TextField
          id={AUTH_FORM_IDS.setup.currentPassword}
          label={AUTH_COPY.password}
          type="password"
          autoComplete="current-password"
          registration={passwordForm.register('password')}
          error={passwordForm.formState.errors.password?.message}
        />
        <SubmitButton isPending={passwordForm.formState.isSubmitting}>{TWO_FACTOR_COPY.setup.continue}</SubmitButton>
      </form>
    )
  }

  const secret = new URL(enrolment.totpUri).searchParams.get(TOTP_SECRET_PARAM)
  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm">{TWO_FACTOR_COPY.setup.scanStep}</p>
      {/* QR codes need dark-on-white to scan, in either theme */}
      <div className="self-center rounded-xl bg-white p-3 ring-1 ring-black/5">
        <QRCode value={enrolment.totpUri} size={TOTP_QR_SIZE_PX} title={TWO_FACTOR_COPY.setup.qrLabel} />
      </div>
      {secret && (
        <p className="text-sm text-muted-foreground">
          {TWO_FACTOR_COPY.setup.manualKey}{' '}
          <code className="font-mono text-xs break-all text-foreground">{secret}</code>
        </p>
      )}
      <BackupCodes codes={enrolment.backupCodes} />
      <form onSubmit={onCode} noValidate className="flex flex-col gap-5">
        {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
        <TextField
          id={AUTH_FORM_IDS.setup.code}
          label={TWO_FACTOR_COPY.code}
          type="text"
          autoComplete="one-time-code"
          registration={codeForm.register('code')}
          error={codeForm.formState.errors.code?.message}
        />
        <SubmitButton isPending={codeForm.formState.isSubmitting}>{TWO_FACTOR_COPY.setup.verify}</SubmitButton>
      </form>
    </div>
  )
}
