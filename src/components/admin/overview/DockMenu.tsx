'use client'

import { useState, type ReactNode } from 'react'
import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import { ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DockLabel } from './DockLabel'
import { DOCK_ICON_CLASS, DOCK_TILE_CLASS, DOCK_TRAILING_CLASS } from './dock-styles'

type DockMenuProps = {
  icon: ReactNode
  label: string
  /** Shown instead of `label` on phones, where four tiles share one row. */
  shortLabel: string
  hint: string
  /** Heading inside the menu (also its accessible name). */
  title: string
  children: ReactNode
}

/**
 * A tile in the home screen's dock that springs a menu up above it. Escape, a click outside or picking an item
 * closes it; focus moves into the menu and back to the tile.
 */
export function DockMenu({ icon, label, shortLabel, hint, title, children }: DockMenuProps) {
  const [isOpen, setOpen] = useState(false)
  return (
    <PopoverPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger className={DOCK_TILE_CLASS}>
        <span className={DOCK_ICON_CLASS}>{icon}</span>
        <DockLabel label={label} shortLabel={shortLabel} hint={hint} />
        <ChevronUp
          aria-hidden
          className={cn(
            DOCK_TRAILING_CLASS,
            'text-muted-foreground transition-transform duration-300',
            isOpen && 'rotate-180',
          )}
        />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="top" sideOffset={14} align="center" collisionPadding={12} className="z-50">
          <PopoverPrimitive.Popup className="dock-menu glass flex max-h-[min(34rem,70svh)] w-[min(24rem,calc(100vw-1.5rem))] flex-col gap-1 overflow-y-auto rounded-[1.5rem] p-2 shadow-glass-lg outline-none">
            <PopoverPrimitive.Title className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {title}
            </PopoverPrimitive.Title>
            {/* Clicking a link inside navigates; close so the menu doesn't linger during the transition */}
            <div onClick={(event) => (event.target as Element).closest('a') && setOpen(false)}>{children}</div>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
