import { ADMIN_INTRO } from '@/constants/admin/shell'

/** Called by the sign-in screens just before they open the panel: the panel then plays its intro once. */
export function queueAdminIntro() {
  try {
    sessionStorage.setItem(ADMIN_INTRO.storageKey, '1')
  } catch {
    // Storage blocked (private mode): no intro, nothing else changes
  }
}

/** True once per sign-in: reads and clears the flag. */
export function takeAdminIntro(): boolean {
  try {
    const queued = sessionStorage.getItem(ADMIN_INTRO.storageKey) !== null
    sessionStorage.removeItem(ADMIN_INTRO.storageKey)
    return queued
  } catch {
    return false
  }
}
