import { CircleHelp, GalleryHorizontalEnd, Images, MessageSquareQuote, Phone, Stethoscope } from 'lucide-react'
import { websiteSectionHref } from '@/constants/admin/website'
import { AdminModule, AdminRoute } from '@/enums/admin'
import { PageSection, WebsitePage } from '@/enums/website'
import type { HomeTask } from '@/types/admin/overview'

export const OVERVIEW_COPY = {
  greeting: (firstName: string) => `Hello, ${firstName}`,
  intro: 'What would you like to update today? Changes go live on the website as soon as you save.',
  viewSite: 'View website',
  tasksHeading: 'Quick tasks',
  allPages: 'Or open a page under Website in the menu to see everything on it.',
  noTasks: 'You can look around but not change anything yet. Ask a super admin for edit access.',
  lastChange: (summary: string, name: string, when: string) =>
    `Last change: ${name} ${summary.charAt(0).toLowerCase()}${summary.slice(1)} · ${when}`,
  recentChanges: (count: number) => `Recent changes (${count})`,
  viewAll: 'See all changes',
  noActivity: 'No changes yet — edits made in the panel will show here.',
} as const

/** The most common jobs, each one click from the home screen. Shown only with Edit on their module. */
export const HOME_TASKS: HomeTask[] = [
  {
    label: 'Change the banner slides',
    hint: 'The big photos at the top of the homepage',
    icon: GalleryHorizontalEnd,
    href: websiteSectionHref(WebsitePage.Home, PageSection.Banner),
    module: AdminModule.HeroSlider,
  },
  {
    label: 'Update phone numbers & hours',
    hint: 'Phones, address, OPD and emergency hours',
    icon: Phone,
    href: AdminRoute.HospitalDetails,
    module: AdminModule.Contact,
  },
  {
    label: 'Add a patient story',
    hint: 'What patients say, on the homepage',
    icon: MessageSquareQuote,
    href: websiteSectionHref(WebsitePage.Home, PageSection.PatientStories),
    module: AdminModule.Testimonials,
  },
  {
    label: 'Edit questions & answers',
    hint: 'The FAQ near the bottom of the homepage',
    icon: CircleHelp,
    href: websiteSectionHref(WebsitePage.Home, PageSection.Faqs),
    module: AdminModule.Faqs,
  },
  {
    label: 'Edit a speciality',
    hint: 'Departments, their descriptions and order',
    icon: Stethoscope,
    href: websiteSectionHref(WebsitePage.Specialities, PageSection.List),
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
