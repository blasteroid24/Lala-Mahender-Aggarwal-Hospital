import { Blocks, Globe, History, House, Images, Settings2, UserRound, Users, UsersRound } from 'lucide-react'
import {
  HOSPITAL_DETAILS_MODULES,
  WEBSITE_PAGES,
  findWebsitePage,
  findWebsiteSection,
  pageModules,
} from '@/constants/admin/website'
import { AdminModule, AdminNavGroup, AdminNavParent, AdminRoute } from '@/enums/admin'
import type {
  AdminNavEntry,
  AdminNavLink,
  AdminNavParentItem,
  AdminNavSection,
  AdminPageMeta,
} from '@/types/admin/navigation'

const HOME: AdminNavLink = {
  href: AdminRoute.Overview,
  title: 'Home',
  description: 'Start here — pick what you’d like to update.',
  icon: House,
  modules: [AdminModule.Overview],
}

const WEBSITE: AdminNavParentItem = {
  parent: AdminNavParent.Website,
  title: 'Website',
  icon: Globe,
  children: [
    ...WEBSITE_PAGES.map((page) => ({
      href: page.route,
      title: page.title,
      description: page.description,
      icon: page.icon,
      modules: pageModules(page),
    })),
    {
      href: AdminRoute.Media,
      title: 'Photos',
      description: 'Every photo the website can use.',
      icon: Images,
      modules: [AdminModule.Media],
    },
    {
      href: AdminRoute.HospitalDetails,
      title: 'Hospital details',
      description: 'Name, logo, phone numbers, address, hours and how the site shows up on Google.',
      icon: Settings2,
      modules: HOSPITAL_DETAILS_MODULES,
    },
  ],
}

const PEOPLE: AdminNavParentItem = {
  parent: AdminNavParent.People,
  title: 'People',
  icon: UsersRound,
  children: [
    {
      href: AdminRoute.Users,
      title: 'Users',
      description: 'Who can sign in to the admin panel and what they can change.',
      icon: Users,
      modules: null,
    },
    {
      href: AdminRoute.ActivityLog,
      title: 'Recent changes',
      description: 'Every change made in the admin panel, and who made it.',
      icon: History,
      modules: [AdminModule.ActivityLog],
    },
  ],
}

const UI_KIT: AdminNavLink = {
  href: AdminRoute.UiKit,
  title: 'UI kit',
  description: 'Every admin component in one place — for design checks.',
  icon: Blocks,
  modules: null,
}

/** The sidebar. Items a user can't open are hidden; the Developer section needs APP_ENV=development. */
export const ADMIN_NAV: AdminNavSection[] = [
  { group: AdminNavGroup.Main, label: null, entries: [HOME, WEBSITE, PEOPLE] },
  { group: AdminNavGroup.Developer, label: 'Developer', entries: [UI_KIT] },
]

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

export const isNavParent = (entry: AdminNavEntry): entry is AdminNavParentItem => 'parent' in entry

const ALL_LINKS: AdminNavLink[] = [
  ...ADMIN_NAV.flatMap((section) =>
    section.entries.flatMap((entry) => (isNavParent(entry) ? entry.children : [entry])),
  ),
  ...ACCOUNT_PAGES,
]

const FALLBACK_PAGE_META: AdminPageMeta = { title: 'Admin', description: '' }

/** Title + one-line description shown in the top bar for a pathname (section editors included). */
export function adminPageMeta(pathname: string): AdminPageMeta {
  const link = ALL_LINKS.find((item) => item.href === pathname)
  if (link) return link
  const [, , , pageKey, sectionKey] = pathname.split('/')
  const page = pageKey ? findWebsitePage(pageKey) : undefined
  const section = page && sectionKey ? findWebsiteSection(page, sectionKey) : undefined
  return section && page
    ? { title: section.title, description: `${page.title} · ${section.description}` }
    : FALLBACK_PAGE_META
}

/** Page `<title>` for an admin route. */
export function adminPageTitle(route: AdminRoute): string {
  return adminPageMeta(route).title
}
