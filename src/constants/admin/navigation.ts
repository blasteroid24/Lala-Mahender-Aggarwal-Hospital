import { History, House, Images, MousePointerClick, UserRound, Users } from 'lucide-react'
import { CONTENT_MODULES } from '@/constants/admin/permissions'
import { AdminModule, AdminRoute } from '@/enums/admin'
import type { AdminNavLink, AdminPageMeta } from '@/types/admin/navigation'

const HOME: AdminNavLink = {
  href: AdminRoute.Overview,
  title: 'Home',
  description: 'Start here — pick what you’d like to update.',
  icon: House,
  modules: [AdminModule.Overview],
}

/** The visual editor: every part of the website — page content, header, footer, hospital details — is edited here. */
const WEBSITE: AdminNavLink = {
  href: AdminRoute.Editor,
  title: 'Edit website',
  description: 'Click any part of the website to change it, then publish.',
  icon: MousePointerClick,
  modules: [...CONTENT_MODULES],
}

const PHOTOS: AdminNavLink = {
  href: AdminRoute.Media,
  title: 'Photos',
  description: 'Every photo the website can use.',
  icon: Images,
  modules: [AdminModule.Media],
}

const USERS: AdminNavLink = {
  href: AdminRoute.Users,
  title: 'Users',
  description: 'Who can sign in to the admin panel and what they can change.',
  icon: Users,
  modules: null,
}

const RECENT_CHANGES: AdminNavLink = {
  href: AdminRoute.ActivityLog,
  title: 'Recent changes',
  description: 'Every change made in the admin panel, and who made it.',
  icon: History,
  modules: [AdminModule.ActivityLog],
}

/** The sidebar, top to bottom. Items a user can't open are hidden. */
export const ADMIN_NAV: AdminNavLink[] = [HOME, WEBSITE, PHOTOS, USERS, RECENT_CHANGES]

/** Pages every signed-in user has that aren't in the sidebar (reached from the account menu). */
const ACCOUNT_PAGES: AdminNavLink[] = [
  {
    href: AdminRoute.Profile,
    title: 'Your account',
    description: 'Password and two-step sign-in.',
    icon: UserRound,
    modules: [AdminModule.Overview],
  },
]

const ALL_LINKS: AdminNavLink[] = [...ADMIN_NAV, ...ACCOUNT_PAGES]

const FALLBACK_PAGE_META: AdminPageMeta = { title: 'Admin', description: '' }

/** Title + one-line description shown in the top bar for a pathname. */
export function adminPageMeta(pathname: string): AdminPageMeta {
  return ALL_LINKS.find((item) => item.href === pathname) ?? FALLBACK_PAGE_META
}

/** Page `<title>` for an admin route. */
export function adminPageTitle(route: AdminRoute): string {
  return adminPageMeta(route).title
}
