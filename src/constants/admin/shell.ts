/** Cookie the sidebar writes when it is collapsed/expanded; read on the server so the rail state doesn't flash. */
export const SIDEBAR_COOKIE_NAME = 'sidebar_state'
export const SIDEBAR_COLLAPSED_VALUE = 'false'

/** The floating sidebar card (D-050): labels fit in 15rem; the icon rail is 3rem wide. */
export const SIDEBAR_WIDTH = '15rem'
export const SIDEBAR_WIDTH_ICON = '3rem'

/** localStorage key next-themes keeps the admin's light/dark choice under (renamed when "System" was dropped). */
export const ADMIN_THEME_STORAGE_KEY = 'lmah-admin-color-mode'

/** The theme switch: the new theme spreads as a circle from the button to the far corner of the page. */
export const THEME_REVEAL = {
  durationMs: 750,
  easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
  pseudoElement: '::view-transition-new(root)',
} as const

export const ADMIN_PANEL_LABEL = 'Admin panel'

/** `<title>` template for admin pages: "Users · LMAH Hospital admin". */
export function adminTitleTemplate(shortName: string): string {
  return `%s · ${shortName} admin`
}

export const ADMIN_SHELL_LABELS = {
  toggleSidebar: 'Toggle sidebar',
  userMenu: 'Account menu',
  profile: 'Your account',
  toggleTheme: 'Switch between light and dark mode',
  signOut: 'Sign out',
  viewSite: 'View website',
  loading: 'Loading…',
} as const

/** Below this width the sidebar becomes a slide-over drawer (Tailwind's `md`). */
export const MOBILE_BREAKPOINT_PX = 768

export const ADMIN_NOT_FOUND = {
  title: 'Page not found',
  description: 'This admin page doesn’t exist or has moved.',
  back: 'Back to Home',
} as const

export const ADMIN_ERROR = {
  title: 'Something went wrong',
  description: 'This screen couldn’t load. Your saved changes are safe — try again, or go back to Home.',
  retry: 'Try again',
  back: 'Back to Home',
  reference: (digest: string) => `Reference for support: ${digest}`,
} as const

export const ADMIN_FORBIDDEN = {
  title: 'No access',
  description: 'Your account can’t open this page. Ask a super admin if you need it.',
  back: 'Back to Home',
} as const

/** The intro after signing in: the backdrop and the shell come forward "from infinity" (D-050). Login screens set the
 *  flag in sessionStorage; the panel plays the intro once and clears it. Removed from <html> once it has finished. */
export const ADMIN_INTRO = {
  storageKey: 'lmah-admin-intro',
  attribute: 'data-intro',
  clearAfterMs: 4000,
} as const

/** The full-screen backdrop behind the glass (rendered in Blender — D-050). Served from /brand, outside /admin, so
 *  the auth proxy never sees the requests. `parallaxPx`: how far it drifts with the pointer. */
export const ADMIN_BACKDROP = {
  dark: '/brand/backdrop/backdrop-dark.webp',
  light: '/brand/backdrop/backdrop-light.webp',
  parallaxPx: 10,
} as const
