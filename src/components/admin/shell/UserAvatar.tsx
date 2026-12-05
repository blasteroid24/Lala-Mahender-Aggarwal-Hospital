import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { initials } from '@/lib/admin-format'
import type { UserAvatarProps } from '@/types/admin/ui'

/** Initials in a tinted circle — the admin panel has no profile photos. */
export function UserAvatar({ name, size }: UserAvatarProps) {
  return (
    <Avatar size={size}>
      <AvatarFallback className="bg-primary/15 font-semibold text-primary">{initials(name)}</AvatarFallback>
    </Avatar>
  )
}
