'use client'

import { memo, useState } from 'react'
import { Ellipsis, KeyRound, Mail, MailX, UserCheck, UserX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { DATA_TABLE_LABELS } from '@/constants/admin/data-table'
import { USERS_COPY } from '@/constants/admin/users'
import { AdminUserStatus } from '@/enums/admin'
import { useAdminAction } from '@/hooks/use-admin-action'
import { deactivateUser, reactivateUser, resendInvite, revokeInvite } from '@/server/actions/users'
import type { UserRowActionsProps } from '@/types/admin/users'
import { EditUserAccessDialog } from './EditUserAccessDialog'

/** The "…" menu on each user row. Your own row has no menu — you can't change or deactivate yourself. Memoised:
 *  the table re-renders every cell on each search keystroke, but a row's user only changes after a save. */
export const UserRowActions = memo(function UserRowActions({ user, isSelf }: UserRowActionsProps) {
  const [isAccessOpen, setIsAccessOpen] = useState(false)
  const [isDeactivateOpen, setIsDeactivateOpen] = useState(false)
  const [isRevokeOpen, setIsRevokeOpen] = useState(false)
  const { run, isPending } = useAdminAction()
  if (isSelf) return <span className="flex justify-end text-xs text-muted-foreground">{USERS_COPY.you}</span>

  const isDeactivated = user.status === AdminUserStatus.Deactivated
  const hasNotJoined = user.status === AdminUserStatus.Invited || user.status === AdminUserStatus.InviteExpired
  const target = { userId: user.id }

  return (
    <div className="flex justify-end">
      <DropdownMenu>
        <DropdownMenuTrigger
          disabled={isPending}
          render={
            <Button variant="ghost" size="icon-sm" aria-label={`${DATA_TABLE_LABELS.rowActions}: ${user.name}`} />
          }
        >
          <Ellipsis aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {!isDeactivated && (
            <DropdownMenuItem onClick={() => setIsAccessOpen(true)}>
              <KeyRound aria-hidden /> {USERS_COPY.actions.editPermissions}
            </DropdownMenuItem>
          )}
          {hasNotJoined && !isDeactivated && (
            <DropdownMenuItem onClick={() => run(resendInvite, target)}>
              <Mail aria-hidden /> {USERS_COPY.actions.resendInvite}
            </DropdownMenuItem>
          )}
          {user.status === AdminUserStatus.Invited && (
            <DropdownMenuItem onClick={() => setIsRevokeOpen(true)}>
              <MailX aria-hidden /> {USERS_COPY.actions.revokeInvite}
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          {isDeactivated ? (
            <DropdownMenuItem onClick={() => run(reactivateUser, target)}>
              <UserCheck aria-hidden /> {USERS_COPY.actions.reactivate}
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem variant="destructive" onClick={() => setIsDeactivateOpen(true)}>
              <UserX aria-hidden /> {USERS_COPY.actions.deactivate}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {isAccessOpen && <EditUserAccessDialog user={user} open={isAccessOpen} onOpenChange={setIsAccessOpen} />}
      <ConfirmDialog
        open={isDeactivateOpen}
        onOpenChange={setIsDeactivateOpen}
        title={USERS_COPY.deactivate.title(user.name)}
        description={USERS_COPY.deactivate.description}
        confirmLabel={USERS_COPY.deactivate.confirm}
        onConfirm={() => run(deactivateUser, target)}
      />
      <ConfirmDialog
        open={isRevokeOpen}
        onOpenChange={setIsRevokeOpen}
        title={USERS_COPY.revoke.title(user.name)}
        description={USERS_COPY.revoke.description}
        confirmLabel={USERS_COPY.revoke.confirm}
        onConfirm={() => run(revokeInvite, target)}
      />
    </div>
  )
})
