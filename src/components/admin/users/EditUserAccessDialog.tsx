'use client'

import { Controller, useForm, useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { FormField } from '@/components/admin/FormField'
import { ACCESS_FORM_IDS, PERMISSION_GRID_IDS } from '@/constants/admin/forms'
import { USERS_COPY } from '@/constants/admin/users'
import { useAdminAction } from '@/hooks/use-admin-action'
import { presetPermissions } from '@/lib/permissions'
import { updateUserAccess } from '@/server/actions/users'
import type { EditUserAccessDialogProps, UserAccessValues } from '@/types/admin/users'
import { PermissionGrid } from './PermissionGrid'
import { RoleSelect } from './RoleSelect'

/** Change someone's role and per-section access. Applies on their next request (D-013). */
export function EditUserAccessDialog({ user, open, onOpenChange }: EditUserAccessDialogProps) {
  const { run, isPending } = useAdminAction()
  const { control, handleSubmit, setValue } = useForm<UserAccessValues>({
    defaultValues: { role: user.role, permissions: user.permissions },
  })
  const role = useWatch({ control, name: 'role' })

  const onSubmit = handleSubmit((values) =>
    run(updateUserAccess, { userId: user.id, ...values }, () => onOpenChange(false)),
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{USERS_COPY.access.title(user.name)}</DialogTitle>
          <DialogDescription>{USERS_COPY.access.description}</DialogDescription>
        </DialogHeader>
        <form id={ACCESS_FORM_IDS.form} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <FormField label={USERS_COPY.invite.role} htmlFor={ACCESS_FORM_IDS.role}>
            <Controller
              control={control}
              name="role"
              render={({ field }) => (
                <RoleSelect
                  id={ACCESS_FORM_IDS.role}
                  value={field.value}
                  onChange={(nextRole) => {
                    field.onChange(nextRole)
                    setValue('permissions', presetPermissions(nextRole))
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
                idPrefix={PERMISSION_GRID_IDS.access}
              />
            )}
          />
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>{USERS_COPY.invite.cancel}</DialogClose>
          <Button type="submit" form={ACCESS_FORM_IDS.form} disabled={isPending} aria-busy={isPending}>
            {USERS_COPY.access.submit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
