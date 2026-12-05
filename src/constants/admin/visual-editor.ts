import { EDIT_TARGET_LABELS } from '@/constants/edit-targets'
import { AdminModule } from '@/enums/admin'
import { ContentEntity, SettingKey } from '@/enums/content'
import { EditTarget } from '@/enums/edit-target'
import { AppRoute } from '@/enums/routes'
import { PreviewDevice, WebsitePage } from '@/enums/website'
import type { EditTargetConfig, EditorPageConfig } from '@/types/admin/visual-editor'

/** The pages the visual editor opens, in switcher order. `previewPath` is the signed-in preview of `publicPath`. */
export const EDITOR_PAGES: EditorPageConfig[] = [
  { page: WebsitePage.Home, title: 'Homepage', publicPath: AppRoute.Home, previewPath: '/preview' },
  { page: WebsitePage.About, title: 'About', publicPath: AppRoute.About, previewPath: '/preview/about' },
  {
    page: WebsitePage.Specialities,
    title: 'Specialities',
    publicPath: AppRoute.Specialities,
    previewPath: '/preview/specialities',
  },
  { page: WebsitePage.Contact, title: 'Contact', publicPath: AppRoute.Contact, previewPath: '/preview/contact' },
]

export const findEditorPage = (page: string | undefined) =>
  EDITOR_PAGES.find((config) => config.page === page) ?? EDITOR_PAGES[0]!

const target = (
  key: EditTarget,
  page: WebsitePage | null,
  modules: AdminModule[],
  content: Pick<EditTargetConfig, 'entities' | 'settings'>,
): EditTargetConfig => ({ key, label: EDIT_TARGET_LABELS[key], page, modules, ...content })

/**
 * Every clickable part: the page it's on (null = header, footer and page settings, on every page), who may see /
 * change it, and the content it edits (used to find the part a pending change belongs to). Page order = top to
 * bottom.
 */
export const EDIT_TARGETS: EditTargetConfig[] = [
  target(EditTarget.Header, null, [AdminModule.Branding], { entities: [], settings: [SettingKey.Branding] }),
  target(EditTarget.HomeBanner, WebsitePage.Home, [AdminModule.HeroSlider], {
    entities: [ContentEntity.HeroSlide],
    settings: [],
  }),
  target(EditTarget.HomeHelp, WebsitePage.Home, [AdminModule.HomeSections], {
    entities: [ContentEntity.QuickLink],
    settings: [],
  }),
  target(EditTarget.HomeCentres, WebsitePage.Home, [AdminModule.HomeSections, AdminModule.Specialities], {
    entities: [],
    settings: [SettingKey.HomeHeadings],
  }),
  target(EditTarget.HomeNumbers, WebsitePage.Home, [AdminModule.HomeSections], {
    entities: [ContentEntity.Stat],
    settings: [],
  }),
  target(EditTarget.HomeFacilities, WebsitePage.Home, [AdminModule.HomeSections], {
    entities: [ContentEntity.Facility],
    settings: [],
  }),
  target(EditTarget.HomeQuality, WebsitePage.Home, [AdminModule.HomeSections], {
    entities: [ContentEntity.QualityPoint],
    settings: [],
  }),
  target(EditTarget.HomeStories, WebsitePage.Home, [AdminModule.HomeSections, AdminModule.Testimonials], {
    entities: [ContentEntity.Testimonial],
    settings: [],
  }),
  target(EditTarget.HomeFaq, WebsitePage.Home, [AdminModule.HomeSections, AdminModule.Faqs], {
    entities: [ContentEntity.Faq],
    settings: [],
  }),
  target(EditTarget.HomeContact, WebsitePage.Home, [AdminModule.Contact], { entities: [], settings: [] }),
  target(EditTarget.AboutIntro, WebsitePage.About, [AdminModule.AboutPage], {
    entities: [],
    settings: [SettingKey.AboutIntro],
  }),
  target(EditTarget.AboutValues, WebsitePage.About, [AdminModule.AboutPage], {
    entities: [ContentEntity.AboutValue],
    settings: [],
  }),
  target(EditTarget.AboutJourney, WebsitePage.About, [AdminModule.AboutPage], {
    entities: [ContentEntity.Milestone],
    settings: [],
  }),
  target(EditTarget.SpecialitiesIntro, WebsitePage.Specialities, [AdminModule.Specialities], {
    entities: [],
    settings: [SettingKey.SpecialitiesHero],
  }),
  target(EditTarget.SpecialitiesList, WebsitePage.Specialities, [AdminModule.Specialities], {
    entities: [ContentEntity.Speciality],
    settings: [],
  }),
  target(EditTarget.ContactIntro, WebsitePage.Contact, [AdminModule.Contact], {
    entities: [],
    settings: [SettingKey.ContactHero],
  }),
  target(EditTarget.ContactDetails, WebsitePage.Contact, [AdminModule.Contact], { entities: [], settings: [] }),
  target(EditTarget.Footer, null, [AdminModule.Contact], {
    entities: [],
    settings: [SettingKey.Contact, SettingKey.Hours, SettingKey.Socials],
  }),
  target(EditTarget.PageSettings, null, [AdminModule.Branding], { entities: [], settings: [SettingKey.Seo] }),
]

export const findEditTarget = (key: string | undefined) => EDIT_TARGETS.find((config) => config.key === key)

/** Targets on a page, top to bottom (header first, footer last; page settings aren't on the page). */
export const pageTargets = (page: WebsitePage) =>
  EDIT_TARGETS.filter((config) => config.key !== EditTarget.PageSettings && (config.page ?? page) === page)

/** Where a pending change can be seen: the first part that edits that content (on the given page if possible). */
export function targetForContent(entity: ContentEntity, entityId: string, page: WebsitePage) {
  const matches = EDIT_TARGETS.filter((config) =>
    entity === ContentEntity.Setting
      ? config.settings.includes(entityId as SettingKey)
      : config.entities.includes(entity),
  )
  return matches.find((config) => (config.page ?? page) === page) ?? matches[0]
}

/** Widths the preview renders the website at, before it's scaled down to fit. */
export const PREVIEW_WIDTH_PX: Record<PreviewDevice, number> = {
  [PreviewDevice.Desktop]: 1280,
  [PreviewDevice.Phone]: 390,
}

/** Fired on `window` after any successful admin save, so the editor's preview re-renders. */
export const CONTENT_SAVED_EVENT = 'lmah:content-saved'

/** Width the editor's preview starts at. */
export const DEFAULT_PREVIEW_DEVICE = PreviewDevice.Desktop

export { EDITOR_PARAMS, editorHref } from './editor-routes'

export const VISUAL_EDITOR_COPY = {
  title: 'Edit website',
  pages: 'Page',
  device: 'Preview width',
  pickTitle: 'Click any part of the page to edit it',
  pickHint: 'Or choose a part here. Changes are saved as drafts — the website only changes when you publish.',
  viewOnly: 'View only',
  close: 'Close panel',
  pageSettings: 'Search & sharing',
  pendingHere: 'Unpublished changes here',
  discard: 'Discard',
  changes: (count: number) => (count ? `${count} unpublished ${count === 1 ? 'change' : 'changes'}` : 'No changes'),
  changesTitle: 'Unpublished changes',
  changesHint: 'Shared by everyone who edits the website. Publishing puts them all on the website at once.',
  noChanges: 'Nothing waiting to publish. Changes you save as drafts appear here.',
  byAt: (name: string | null, at: string) => `${name ?? 'Someone'} · ${at}`,
  newItem: 'New',
  deleted: 'Will be deleted',
  conflict: 'Changed by someone else since',
  notYours: 'You can’t edit this section',
  showMe: 'Show me',
  discardAll: 'Discard all',
  discardAllConfirm: {
    title: 'Discard every change you can edit?',
    description: 'The drafts are deleted and the website stays as it is. This can’t be undone.',
    confirm: 'Discard all',
  },
  publish: 'Publish',
  publishing: 'Publishing…',
  publishTitle: 'Publish changes to the website?',
  publishDescription: (count: number) =>
    `${count} ${count === 1 ? 'change goes' : 'changes go'} live straight away. Every change is kept in its history.`,
  conflictsTitle: 'Some changes clash with newer edits',
  conflictsDescription:
    'Someone changed these on the website after the draft was started. Publishing anyway replaces their version.',
  publishAnyway: 'Publish anyway',
  cancel: 'Cancel',
  openSite: 'Open the website',
  previewTitle: (page: string) => `Preview of the ${page} page with unpublished changes`,
  mobileHint: 'Pick a part of the page to edit. The preview needs a larger screen.',
  specialitiesLink: 'Edit the specialities list',
  desktop: 'Computer',
  phone: 'Phone',
} as const
