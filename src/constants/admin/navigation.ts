import {
  Blocks,
  CircleHelp,
  GalleryHorizontalEnd,
  History,
  Images,
  Info,
  LayoutDashboard,
  LayoutTemplate,
  MessageSquareQuote,
  Palette,
  Phone,
  Stethoscope,
  UserRound,
  Users,
} from 'lucide-react'
import { AdminModule, AdminNavGroup, AdminRoute } from '@/enums/admin'
import type { AdminNavItem, AdminNavSection, AdminPageMeta } from '@/types/admin/navigation'

const CONTENT_ITEMS: AdminNavItem[] = [
  {
    href: AdminRoute.Overview,
    title: 'Overview',
    description: 'Content at a glance and recent changes.',
    icon: LayoutDashboard,
    module: AdminModule.Overview,
    isReady: true,
  },
  {
    href: AdminRoute.Branding,
    title: 'Branding',
    description: 'Logo, hospital names and search-engine defaults.',
    icon: Palette,
    module: AdminModule.Branding,
    isReady: false,
  },
  {
    href: AdminRoute.Contact,
    title: 'Contact & hours',
    description: 'Phones, email, address, OPD hours and social links.',
    icon: Phone,
    module: AdminModule.Contact,
    isReady: false,
  },
  {
    href: AdminRoute.HeroSlider,
    title: 'Hero slider',
    description: 'The banner slides at the top of the homepage.',
    icon: GalleryHorizontalEnd,
    module: AdminModule.HeroSlider,
    isReady: false,
  },
  {
    href: AdminRoute.HomeSections,
    title: 'Home sections',
    description: 'Quick links, stats, facilities and quality points.',
    icon: LayoutTemplate,
    module: AdminModule.HomeSections,
    isReady: false,
  },
  {
    href: AdminRoute.Specialities,
    title: 'Specialities',
    description: 'Centres of excellence shown on the homepage and their own page.',
    icon: Stethoscope,
    module: AdminModule.Specialities,
    isReady: false,
  },
  {
    href: AdminRoute.Testimonials,
    title: 'Testimonials',
    description: 'Patient stories on the homepage.',
    icon: MessageSquareQuote,
    module: AdminModule.Testimonials,
    isReady: false,
  },
  {
    href: AdminRoute.Faqs,
    title: 'FAQs',
    description: 'Questions and answers on the homepage.',
    icon: CircleHelp,
    module: AdminModule.Faqs,
    isReady: false,
  },
  {
    href: AdminRoute.AboutPage,
    title: 'About page',
    description: 'Mission, values and the hospital timeline.',
    icon: Info,
    module: AdminModule.AboutPage,
    isReady: false,
  },
  {
    href: AdminRoute.Media,
    title: 'Media library',
    description: 'Every image used on the site.',
    icon: Images,
    module: AdminModule.Media,
    isReady: false,
  },
]

const ADMINISTRATION_ITEMS: AdminNavItem[] = [
  {
    href: AdminRoute.Users,
    title: 'Users',
    description: 'Who can sign in to the admin panel and what they can change.',
    icon: Users,
    module: null,
    isReady: true,
  },
  {
    href: AdminRoute.ActivityLog,
    title: 'Activity log',
    description: 'Every change made in the admin panel.',
    icon: History,
    module: AdminModule.ActivityLog,
    isReady: true,
  },
]

const DEVELOPER_ITEMS: AdminNavItem[] = [
  {
    href: AdminRoute.UiKit,
    title: 'UI kit',
    description: 'Every admin component in one place — for design checks.',
    icon: Blocks,
    module: null,
    isReady: true,
  },
]

/** Sidebar sections, in order. Items a user can't open are hidden; the Developer section needs APP_ENV=development. */
export const ADMIN_NAV: AdminNavSection[] = [
  { group: AdminNavGroup.Content, label: 'Sections', items: CONTENT_ITEMS },
  { group: AdminNavGroup.Administration, label: 'Administration', items: ADMINISTRATION_ITEMS },
  { group: AdminNavGroup.Developer, label: 'Developer', items: DEVELOPER_ITEMS },
]

/** Pages every signed-in user has that aren't in the sidebar (reached from the account menu). */
const ACCOUNT_PAGES: AdminNavItem[] = [
  {
    href: AdminRoute.Profile,
    title: 'Your account',
    description: 'Password and two-step sign-in.',
    icon: UserRound,
    module: AdminModule.Overview,
    isReady: true,
  },
]

const ALL_ITEMS = [...ADMIN_NAV.flatMap((section) => section.items), ...ACCOUNT_PAGES]

const FALLBACK_PAGE_META: AdminPageMeta = { title: 'Admin', description: '' }

/** Title + one-line description shown in the top bar for a pathname. */
export function adminPageMeta(pathname: string): AdminPageMeta {
  return ALL_ITEMS.find((item) => item.href === pathname) ?? FALLBACK_PAGE_META
}

/** Page `<title>` for an admin route. */
export function adminPageTitle(route: AdminRoute): string {
  return adminPageMeta(route).title
}

/** Whether the screen behind an admin route is built yet (unbuilt ones render disabled with a "Soon" badge). */
export function isAdminRouteReady(route: string): boolean {
  return ALL_ITEMS.some((item) => item.href === route && item.isReady)
}
