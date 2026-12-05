/** Cookie the sidebar writes when it is collapsed/expanded; read on the server so the rail state doesn't flash. */
export const SIDEBAR_COOKIE_NAME = 'sidebar_state'
export const SIDEBAR_COLLAPSED_VALUE = 'false'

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
