'use client'

import { useLayoutEffect } from 'react'
import { ADMIN_INTRO } from '@/constants/admin/shell'
import { takeAdminIntro } from '@/lib/admin-intro'

/** Plays the "from infinity" intro once after sign-in: marks <html> before the first paint so the backdrop and the
 *  shell's panels start far away (admin.css), then removes the mark once everything has arrived. Reduced motion is
 *  handled in CSS (the animations don't run). Renders nothing.
 *  The timer is deliberately not cleared on unmount: the flag can be taken only once, so a second run of the effect
 *  (React's development double-run, or a quick remount) must not cut the intro short. */
export function AdminIntro() {
  useLayoutEffect(() => {
    if (!takeAdminIntro()) return
    const root = document.documentElement
    root.setAttribute(ADMIN_INTRO.attribute, '')
    window.setTimeout(() => root.removeAttribute(ADMIN_INTRO.attribute), ADMIN_INTRO.clearAfterMs)
  }, [])
  return null
}
