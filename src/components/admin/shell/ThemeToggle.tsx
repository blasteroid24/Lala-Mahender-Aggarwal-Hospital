'use client'

import type { MouseEvent } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { ADMIN_SHELL_LABELS, THEME_REVEAL } from '@/constants/admin/shell'
import { ThemeMode } from '@/enums/admin'
import { ThemeIcon } from './ThemeIcon'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** Puts the theme class on <html> straight away, so the view transition snapshots the new look. */
function applyThemeClass(theme: ThemeMode) {
  const root = document.documentElement
  root.classList.remove(...Object.values(ThemeMode))
  root.classList.add(theme)
  root.style.colorScheme = theme
}

/** Top-bar button: one click switches light ↔ dark. The new theme spreads as a circle from the button to the far
 *  corner of the page (View Transitions API); browsers without it, or with reduced motion, just switch. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next = resolvedTheme === ThemeMode.Light ? ThemeMode.Dark : ThemeMode.Light
    if (!document.startViewTransition || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      setTheme(next)
      return
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    // Radius that reaches the corner farthest from the button
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    const transition = document.startViewTransition(() => {
      applyThemeClass(next)
      setTheme(next)
    })
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: THEME_REVEAL.durationMs, easing: THEME_REVEAL.easing, pseudoElement: THEME_REVEAL.pseudoElement },
      )
    })
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={ADMIN_SHELL_LABELS.toggleTheme}
      title={ADMIN_SHELL_LABELS.toggleTheme}
      className="rounded-full"
    >
      <ThemeIcon />
    </Button>
  )
}
