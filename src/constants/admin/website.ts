import {
  BarChart3,
  Building2,
  CircleHelp,
  GalleryHorizontalEnd,
  Hand,
  House,
  Info,
  ListChecks,
  MessageSquareQuote,
  Milestone,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TextCursorInput,
} from 'lucide-react'
import { AdminModule, AdminRoute } from '@/enums/admin'
import { ContentEntity } from '@/enums/content'
import { AboutSection, AppRoute, HomeSection } from '@/enums/routes'
import { SPECIALITIES_LIST_ANCHOR } from '@/constants/site'
import { PageSection, PreviewDevice, WebsitePage } from '@/enums/website'
import type { WebsitePageConfig, WebsiteSectionConfig } from '@/types/admin/website'

/** Every public page the admin edits, with its sections in the order they appear on the website. */
export const WEBSITE_PAGES: WebsitePageConfig[] = [
  {
    page: WebsitePage.Home,
    route: AdminRoute.HomePage,
    title: 'Homepage',
    description: 'The first page visitors see.',
    icon: House,
    publicPath: AppRoute.Home,
    sections: [
      {
        section: PageSection.Banner,
        title: 'Banner slides',
        description: 'The big photos with text at the very top. They change every few seconds.',
        icon: GalleryHorizontalEnd,
        modules: [AdminModule.HeroSlider],
        list: ContentEntity.HeroSlide,
        anchor: null,
      },
      {
        section: PageSection.HelpCard,
        title: '“How can we help” card',
        description: 'The call, WhatsApp and directions shortcuts under the banner.',
        icon: Hand,
        modules: [AdminModule.HomeSections],
        list: ContentEntity.QuickLink,
        anchor: HomeSection.Help,
      },
      {
        section: PageSection.Specialities,
        title: 'Centres of Excellence',
        description: 'The specialities with tabs. The specialities themselves are edited on the Specialities page.',
        icon: Stethoscope,
        modules: [AdminModule.HomeSections, AdminModule.Specialities],
        list: null,
        anchor: HomeSection.Centres,
      },
      {
        section: PageSection.Numbers,
        title: 'Numbers',
        description: 'The blue band of figures, like years of service and beds.',
        icon: BarChart3,
        modules: [AdminModule.HomeSections],
        list: ContentEntity.Stat,
        anchor: HomeSection.Numbers,
      },
      {
        section: PageSection.Facilities,
        title: 'Facilities',
        description: 'Photo cards of the hospital’s equipment and spaces.',
        icon: Building2,
        modules: [AdminModule.HomeSections],
        list: ContentEntity.Facility,
        anchor: HomeSection.Facilities,
      },
      {
        section: PageSection.Quality,
        title: 'Quality & safety',
        description: 'The row of standards under the facilities.',
        icon: ShieldCheck,
        modules: [AdminModule.HomeSections],
        list: ContentEntity.QualityPoint,
        anchor: HomeSection.Quality,
      },
      {
        section: PageSection.PatientStories,
        title: 'Patient stories',
        description: 'What patients and families say about the hospital.',
        icon: MessageSquareQuote,
        modules: [AdminModule.HomeSections, AdminModule.Testimonials],
        list: ContentEntity.Testimonial,
        anchor: HomeSection.Stories,
      },
      {
        section: PageSection.Faqs,
        title: 'Questions & answers',
        description: 'Common questions near the bottom of the page.',
        icon: CircleHelp,
        modules: [AdminModule.HomeSections, AdminModule.Faqs],
        list: ContentEntity.Faq,
        anchor: HomeSection.Faq,
      },
    ],
    note: {
      text: 'Phone numbers, address and hours at the bottom of the page come from Hospital details.',
      label: 'Open Hospital details',
      href: AdminRoute.HospitalDetails,
    },
  },
  {
    page: WebsitePage.About,
    route: AdminRoute.AboutPage,
    title: 'About page',
    description: 'The hospital’s story, mission and values.',
    icon: Info,
    publicPath: AppRoute.About,
    sections: [
      {
        section: PageSection.Intro,
        title: 'Heading & mission',
        description: 'The heading at the top, the mission text and its two photos.',
        icon: TextCursorInput,
        modules: [AdminModule.AboutPage],
        list: null,
        anchor: AboutSection.Mission,
      },
      {
        section: PageSection.Values,
        title: 'Core values',
        description: 'The cards under “Our core values”.',
        icon: Sparkles,
        modules: [AdminModule.AboutPage],
        list: ContentEntity.AboutValue,
        anchor: AboutSection.Values,
      },
      {
        section: PageSection.Timeline,
        title: 'Timeline',
        description: 'The milestones in the hospital’s history.',
        icon: Milestone,
        modules: [AdminModule.AboutPage],
        list: ContentEntity.Milestone,
        anchor: AboutSection.Journey,
      },
    ],
    note: {
      text: 'The numbers on this page are the same as on the homepage — edit them in Homepage → Numbers.',
      label: 'Open the homepage',
      href: AdminRoute.HomePage,
    },
  },
  {
    page: WebsitePage.Specialities,
    route: AdminRoute.SpecialitiesPage,
    title: 'Specialities page',
    description: 'Every department, with a description of each.',
    icon: Stethoscope,
    publicPath: AppRoute.Specialities,
    sections: [
      {
        section: PageSection.Intro,
        title: 'Page heading',
        description: 'The heading and short intro at the top of the page.',
        icon: TextCursorInput,
        modules: [AdminModule.Specialities],
        list: null,
        anchor: null,
      },
      {
        section: PageSection.List,
        title: 'Specialities',
        description: 'Each department: its name, icon, summary and full description. Also shown on the homepage.',
        icon: ListChecks,
        modules: [AdminModule.Specialities],
        list: ContentEntity.Speciality,
        anchor: SPECIALITIES_LIST_ANCHOR,
      },
    ],
  },
  {
    page: WebsitePage.Contact,
    route: AdminRoute.ContactPage,
    title: 'Contact page',
    description: 'How patients reach the hospital.',
    icon: Phone,
    publicPath: AppRoute.Contact,
    sections: [
      {
        section: PageSection.Intro,
        title: 'Page heading',
        description: 'The heading and short intro at the top of the page.',
        icon: TextCursorInput,
        modules: [AdminModule.Contact],
        list: null,
        anchor: null,
      },
    ],
    note: {
      text: 'Phone numbers, email, address, hours and the map link are in Hospital details.',
      label: 'Open Hospital details',
      href: AdminRoute.HospitalDetails,
    },
  },
]

export const websiteSectionHref = (page: WebsitePage, section: PageSection) => `/admin/pages/${page}/${section}`

/** The public page, scrolled to the section (if it has an anchor). */
export const publicSectionHref = (path: string, anchor: string | null) => (anchor ? `${path}#${anchor}` : path)

export function findWebsitePage(page: string): WebsitePageConfig | undefined {
  return WEBSITE_PAGES.find((config) => config.page === page)
}

export function findWebsiteSection(page: WebsitePageConfig, section: string): WebsiteSectionConfig | undefined {
  return page.sections.find((config) => config.section === section)
}

/** Every module that gives access to some part of a page. */
export const pageModules = (page: WebsitePageConfig) => [
  ...new Set(page.sections.flatMap((section) => section.modules)),
]

/** Hospital details edits two modules' settings. */
export const HOSPITAL_DETAILS_MODULES = [AdminModule.Branding, AdminModule.Contact]

export const WEBSITE_COPY = {
  edit: 'Edit',
  preview: 'Preview',
  viewPage: 'View this page',
  back: (page: string) => `Back to ${page}`,
  status: (showing: number, hidden: number) =>
    hidden ? `${showing} showing · ${hidden} hidden` : `${showing} showing on the website`,
  textOnly: 'Heading and text',
  previewTitle: 'Live preview',
  previewHint: 'This is the real website. It refreshes each time you save.',
  previewFrame: (page: string) => `Preview of the ${page}`,
  desktop: 'Computer',
  phone: 'Phone',
  refresh: 'Refresh preview',
  openInTab: 'Open in a new tab',
  sectionsTitle: (page: string) => `What’s on the ${page.toLowerCase()}`,
  sectionsHint:
    'Each part of the page, top to bottom. Click Edit to change it — you’ll see the page beside you as you work.',
  specialitiesListLink: 'Edit the specialities list',
  homeHeading: 'Section heading',
  homeHeadingHint: 'The small heading, title and intro above this part of the homepage.',
} as const

/** Fired on `window` after any successful admin save, so the live preview can reload. */
export const CONTENT_SAVED_EVENT = 'lmah:content-saved'

/** Added to the preview's URL (changing it reloads the frame); the site ignores it. */
export const PREVIEW_VERSION_PARAM = 'preview'

/** A second scroll to the section, after the site's start-up animations. */
export const PREVIEW_SCROLL_RETRY_MS = 900

/** Widths the preview renders the website at, before it's scaled down to fit. */
export const PREVIEW_WIDTH_PX: Record<PreviewDevice, number> = {
  [PreviewDevice.Desktop]: 1280,
  [PreviewDevice.Phone]: 390,
}
