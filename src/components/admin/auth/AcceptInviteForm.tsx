'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormMessage } from '@/components/admin/FormMessage'
import { AUTH_COPY, AUTH_SCREENS } from '@/constants/admin/auth'
import { AUTH_FORM_IDS } from '@/constants/admin/forms'
import { AdminRoute, StatusTone } from '@/enums/admin'
import { acceptInviteSchema } from '@/schemas/admin-users'
import { acceptInviteAction } from '@/server/actions/auth'
import type { AcceptInviteFormProps, AcceptInviteValues } from '@/types/admin/auth'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

/** Name + new password for an invite link. On success the server signs the user in and redirects. */
export function AcceptInviteForm({ token, name, email }: AcceptInviteFormProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AcceptInviteValues>({
    resolver: zodResolver(acceptInviteSchema),
    defaultValues: { token, name, password: '', confirmPassword: '' },
  })

  const onSubmit = handleSubmit((values) => {
    setError(null)
    startTransition(async () => {
      const result = await acceptInviteAction(values)
      setError(result.message)
    })
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
      <p className="text-sm text-muted-foreground">
        {AUTH_COPY.email}: <span className="font-medium text-foreground">{email}</span>
      </p>
      <TextField
        id={AUTH_FORM_IDS.invite.name}
        label={AUTH_COPY.name}
        type="text"
        autoComplete="name"
        registration={register('name')}
        error={errors.name?.message}
      />
      <TextField
        id={AUTH_FORM_IDS.invite.password}
        label={AUTH_COPY.newPassword}
        type="password"
        autoComplete="new-password"
        registration={register('password')}
        error={errors.password?.message}
        hint={AUTH_COPY.passwordHint}
      />
      <TextField
        id={AUTH_FORM_IDS.invite.confirmPassword}
        label={AUTH_COPY.confirmPassword}
        type="password"
        autoComplete="new-password"
        registration={register('confirmPassword')}
        error={errors.confirmPassword?.message}
      />
      <SubmitButton isPending={isPending}>{AUTH_SCREENS[AdminRoute.AcceptInvite].submit}</SubmitButton>
    </form>
  )
}
