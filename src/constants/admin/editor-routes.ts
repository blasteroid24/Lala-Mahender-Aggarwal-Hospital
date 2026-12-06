// Relative imports only: next.config.ts loads this file for its redirects, without the `@/` path alias.
import { AdminRoute } from '../../enums/admin'
import { EditTarget } from '../../enums/edit-target'
import { WebsitePage } from '../../enums/website'

/** Search params of `/admin/editor`. */
export const EDITOR_PARAMS = { page: 'page', target: 'target' } as const

/** The visual editor, open on a page and (optionally) one of its parts. */
export const editorHref = (page: WebsitePage, target?: EditTarget | null) =>
  `${AdminRoute.Editor}?${EDITOR_PARAMS.page}=${page}${target ? `&${EDITOR_PARAMS.target}=${target}` : ''}`

/** Old `/admin/pages/<page>/<section>` screens (removed in stage 8) and the part of the editor that replaced each. */
const LEGACY_SECTIONS: [WebsitePage, string, EditTarget][] = [
  [WebsitePage.Home, 'banner', EditTarget.HomeBanner],
  [WebsitePage.Home, 'help-card', EditTarget.HomeHelp],
  [WebsitePage.Home, 'specialities', EditTarget.HomeCentres],
  [WebsitePage.Home, 'numbers', EditTarget.HomeNumbers],
  [WebsitePage.Home, 'facilities', EditTarget.HomeFacilities],
  [WebsitePage.Home, 'quality', EditTarget.HomeQuality],
  [WebsitePage.Home, 'patient-stories', EditTarget.HomeStories],
  [WebsitePage.Home, 'faqs', EditTarget.HomeFaq],
  [WebsitePage.About, 'intro', EditTarget.AboutIntro],
  [WebsitePage.About, 'values', EditTarget.AboutValues],
  [WebsitePage.About, 'timeline', EditTarget.AboutJourney],
  [WebsitePage.Specialities, 'intro', EditTarget.SpecialitiesIntro],
  [WebsitePage.Specialities, 'list', EditTarget.SpecialitiesList],
  [WebsitePage.Contact, 'intro', EditTarget.ContactIntro],
]

/**
 * Bookmarks and old links to the removed screens open the same part in the visual editor. Specific sections first;
 * anything else under a page opens that page; Hospital details opens the footer (contact, hours, socials).
 */
export const LEGACY_ADMIN_REDIRECTS: { source: string; destination: string }[] = [
  ...LEGACY_SECTIONS.map(([page, section, target]) => ({
    source: `/admin/pages/${page}/${section}`,
    destination: editorHref(page, target),
  })),
  ...Object.values(WebsitePage).map((page) => ({
    source: `/admin/pages/${page}/:rest*`,
    destination: editorHref(page),
  })),
  { source: '/admin/pages/:rest*', destination: AdminRoute.Editor },
  { source: '/admin/hospital-details', destination: editorHref(WebsitePage.Home, EditTarget.Footer) },
]
