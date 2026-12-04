import Link from 'next/link'
import { LINK_ACTION_ICONS } from '@/constants/icons'
import { LinkAction } from '@/enums/content'
import { isExternalAction } from '@/lib/contact'
import type { ActionLinkProps } from '@/types/action-link'

/** A content button: next/link for internal paths, a plain link for tel:/WhatsApp/maps (external ones in a new tab). */
export function ActionLink({ action, href, className, withIcon = true, children }: ActionLinkProps) {
  const Icon = withIcon ? LINK_ACTION_ICONS[action] : null
  const content = (
    <>
      {Icon && <Icon className="size-4" aria-hidden />}
      {children}
    </>
  )
  if (action === LinkAction.InternalLink) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    )
  }
  const external = isExternalAction(action) ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a href={href} className={className} {...external}>
      {content}
    </a>
  )
}
