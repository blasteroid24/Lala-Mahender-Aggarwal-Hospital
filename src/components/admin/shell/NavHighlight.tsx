'use client'

import { m } from 'motion/react'
import { NAV_ACTIVE_SPRING, NAV_HOVER_SPRING } from './nav-styles'

/**
 * The pills behind a sidebar item. There is one hover pill and one "current page" pill for the whole sidebar
 * (shared `layoutId`), so moving between items makes them glide instead of jumping. The item needs
 * `relative isolate`.
 */
export function NavHighlight({ isActive, isHovered }: { isActive: boolean; isHovered: boolean }) {
  return (
    <>
      {isHovered && !isActive && (
        <m.span
          layoutId="admin-nav-hover"
          aria-hidden
          transition={NAV_HOVER_SPRING}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-sidebar-accent"
        />
      )}
      {isActive && (
        <m.span
          layoutId="admin-nav-active"
          aria-hidden
          transition={NAV_ACTIVE_SPRING}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-primary/12 shadow-[0_0_18px_-6px_var(--color-primary)] ring-1 ring-primary/25"
        />
      )}
    </>
  )
}
