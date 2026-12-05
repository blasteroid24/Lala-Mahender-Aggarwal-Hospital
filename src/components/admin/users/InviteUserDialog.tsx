'use client'

import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { FormField } from '@/components/admin/FormField'
import { INVITE_FORM_IDS, PERMISSION_GRID_IDS } from '@/constants/admin/forms'
import { USERS_COPY } from '@/constants/admin/users'
import { RolePreset } from '@/enums/admin'
import { useAdminAction } from '@/hooks/use-admin-action'
import { presetPermissions } from '@/lib/permissions'
import { inviteUserSchema } from '@/schemas/admin-users'
import { inviteUser } from '@/server/actions/users'
import type { InviteUserValues } from '@/types/admin/users'
import { PermissionGrid } from './PermissionGrid'
import { RoleSelect } from './RoleSelect'

const DEFAULT_ROLE = RolePreset.Editor

const defaultValues = (): InviteUserValues => ({
  name: '',
  email: '',
  role: DEFAULT_ROLE,
  permissions: presetPermissions(DEFAULT_ROLE),
})

/** "Invite user" button + dialog: name, email, role preset and per-section permissions (D-014). */
export function InviteUserDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const { run, isPending } = useAdminAction()
  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InviteUserValues>({ resolver: zodResolver(inviteUserSchema), defaultValues: defaultValues() })
  const role = useWatch({ control, name: 'role' })

  function onOpenChange(open: boolean) {
    setIsOpen(open)
    if (!open) reset(defaultValues())
  }

  const onSubmit = handleSubmit((values) => run(inviteUser, values, () => onOpenChange(false)))

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger render={<Button />}>
        <UserPlus aria-hidden /> {USERS_COPY.inviteUser}
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{USERS_COPY.invite.title}</DialogTitle>
          <DialogDescription>{USERS_COPY.invite.description}</DialogDescription>
        </DialogHeader>
        <form id={INVITE_FORM_IDS.form} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <FormField label={USERS_COPY.invite.name} htmlFor={INVITE_FORM_IDS.name} error={errors.name?.message}>
            <Input
              id={INVITE_FORM_IDS.name}
              autoComplete="off"
              aria-invalid={Boolean(errors.name)}
              {...register('name')}
            />
          </FormField>
          <FormField
            label={USERS_COPY.invite.email}
            htmlFor={INVITE_FORM_IDS.email}
            hint={USERS_COPY.invite.emailHint}
            error={errors.email?.message}
          >
            <Input
              id={INVITE_FORM_IDS.email}
              type="email"
              autoComplete="off"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
          </FormField>
          <FormField label={USERS_COPY.invite.role} htmlFor={INVITE_FORM_IDS.role} hint={USERS_COPY.invite.roleHint}>
            <Controller
              control={control}
              name="role"
              render={({ field }) => (
                <RoleSelect
                  id={INVITE_FORM_IDS.role}
                  value={field.value}
                  onChange={(role) => {
                    field.onChange(role)
                    // A new role starts from its preset; tweaks are made after choosing it
                    setValue('permissions', presetPermissions(role))
                  }}
                />
              )}
            />
          </FormField>
          <Controller
            control={control}
            name="permissions"
            render={({ field }) => (
              <PermissionGrid
                role={role}
                value={field.value}
                onChange={field.onChange}
                idPrefix={PERMISSION_GRID_IDS.invite}
              />
            )}
          />
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>{USERS_COPY.invite.cancel}</DialogClose>
          <Button type="submit" form={INVITE_FORM_IDS.form} disabled={isPending} aria-busy={isPending}>
            {USERS_COPY.invite.submit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
