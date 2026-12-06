import { useSyncExternalStore } from 'react'
import { MOBILE_BREAKPOINT_PX } from '@/constants/admin/shell'

const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT_PX - 1}px)`

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const getSnapshot = () => window.matchMedia(MOBILE_QUERY).matches
// The server renders the desktop layout; the sidebar becomes a drawer after hydration on small screens
const getServerSnapshot = () => false

/** True below the `md` breakpoint (the sidebar turns into a drawer). */
export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
