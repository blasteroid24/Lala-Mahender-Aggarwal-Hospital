'use client'

import Link from 'next/link'
import { ChevronDown, ExternalLink, LogOut, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ADMIN_SHELL_LABELS } from '@/constants/admin/shell'
import { AdminRoute } from '@/enums/admin'
import { AppRoute } from '@/enums/routes'
import { useSignOut } from '@/hooks/use-sign-out'
import type { UserMenuProps } from '@/types/admin/shell'
import { UserAvatar } from './UserAvatar'

/** The user chip in the top bar: account, website and sign out (the theme switch sits next to it). */
export function UserMenu({ user }: UserMenuProps) {
  const signOut = useSignOut()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="h-10 gap-2 rounded-full pr-2 pl-1" />}>
        <UserAvatar name={user.name} />
        <span className="sr-only sm:not-sr-only sm:flex sm:flex-col sm:items-start sm:leading-tight">
          <span className="text-sm font-semibold">{user.name}</span>
          <span className="text-xs font-normal text-muted-foreground">{user.roleLabel}</span>
        </span>
        <ChevronDown className="text-muted-foreground" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5 py-1.5">
            <span className="text-sm font-semibold text-foreground">{user.name}</span>
            <span className="truncate text-xs font-normal text-muted-foreground">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLinkItem render={<Link href={AdminRoute.Profile} />}>
          <UserRound aria-hidden /> {ADMIN_SHELL_LABELS.profile}
        </DropdownMenuLinkItem>
        <DropdownMenuLinkItem href={AppRoute.Home} target="_blank" rel="noreferrer">
          <ExternalLink aria-hidden /> {ADMIN_SHELL_LABELS.viewSite}
        </DropdownMenuLinkItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut}>
          <LogOut aria-hidden /> {ADMIN_SHELL_LABELS.signOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
