import { CircleHelp, GalleryHorizontalEnd, Images, MessageSquareQuote, Phone, Stethoscope } from 'lucide-react'
import { editorHref } from '@/constants/admin/visual-editor'
import { AdminModule, AdminRoute } from '@/enums/admin'
import { EditTarget } from '@/enums/edit-target'
import { WebsitePage } from '@/enums/website'
import type { HomeTask } from '@/types/admin/overview'

export const OVERVIEW_COPY = {
  greeting: (firstName: string) => `Hello, ${firstName}`,
  intro: 'Click any part of the website to change it — your changes go live when you publish.',
  dockLabel: 'Shortcuts',
  editWebsite: 'Edit website',
  editShort: 'Edit',
  editHint: 'Click any part to change it',
  pendingHint: (count: number) => `${count} waiting to publish`,
  viewSite: 'View website',
  viewSiteShort: 'Website',
  viewSiteHint: 'Opens in a new tab',
  tasksHeading: 'Quick tasks',
  tasksShort: 'Tasks',
  tasksHint: (count: number) => `${count} shortcuts`,
  noTasks: 'You can look around but not change anything yet. Ask a super admin for edit access.',
  recentTitle: 'Recent changes',
  recentShort: 'Changes',
  recentHint: (when: string) => `Last: ${when}`,
  recentEmpty: 'Nothing yet',
  recentChanges: (count: number) => `Latest ${count} ${count === 1 ? 'change' : 'changes'}`,
  viewAll: 'See all changes',
  noActivity: 'No changes yet — edits made in the panel will show here.',
} as const

/** The most common jobs, each one click from the home screen. Shown only with Edit on their module. */
export const HOME_TASKS: HomeTask[] = [
  {
    label: 'Change the banner slides',
    hint: 'The big photos at the top of the homepage',
    icon: GalleryHorizontalEnd,
    href: editorHref(WebsitePage.Home, EditTarget.HomeBanner),
    module: AdminModule.HeroSlider,
  },
  {
    label: 'Update phone numbers & hours',
    hint: 'Phones, address, OPD and emergency hours',
    icon: Phone,
    href: editorHref(WebsitePage.Contact, EditTarget.ContactDetails),
    module: AdminModule.Contact,
  },
  {
    label: 'Add a patient story',
    hint: 'What patients say, on the homepage',
    icon: MessageSquareQuote,
    href: editorHref(WebsitePage.Home, EditTarget.HomeStories),
    module: AdminModule.Testimonials,
  },
  {
    label: 'Edit questions & answers',
    hint: 'The FAQ near the bottom of the homepage',
    icon: CircleHelp,
    href: editorHref(WebsitePage.Home, EditTarget.HomeFaq),
    module: AdminModule.Faqs,
  },
  {
    label: 'Edit a speciality',
    hint: 'Departments, their descriptions and order',
    icon: Stethoscope,
    href: editorHref(WebsitePage.Specialities, EditTarget.SpecialitiesList),
    module: AdminModule.Specialities,
  },
  {
    label: 'Upload photos',
    hint: 'Add pictures to use anywhere on the site',
    icon: Images,
    href: AdminRoute.Media,
    module: AdminModule.Media,
  },
]
