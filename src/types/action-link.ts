import type { ReactNode } from 'react'
import type { LinkAction } from '@/enums/content'

export type ActionLinkProps = {
  action: LinkAction
  href: string
  className?: string
  /** Show the action's icon before the label. */
  withIcon?: boolean
  children: ReactNode
}
