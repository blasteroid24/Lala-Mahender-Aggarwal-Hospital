import { EditTarget } from '@/enums/edit-target'

/** What each clickable part is called — on the hover chip in the preview and in the editor's panel. */
export const EDIT_TARGET_LABELS: Record<EditTarget, string> = {
  [EditTarget.Header]: 'Header · Name & logo',
  [EditTarget.Footer]: 'Footer · Contact, hours & social links',
  [EditTarget.PageSettings]: 'Search & sharing',
  [EditTarget.HomeBanner]: 'Banner slides',
  [EditTarget.HomeHelp]: '“How can we help” card',
  [EditTarget.HomeCentres]: 'Centres of Excellence',
  [EditTarget.HomeNumbers]: 'Numbers',
  [EditTarget.HomeFacilities]: 'Facilities',
  [EditTarget.HomeQuality]: 'Quality & safety',
  [EditTarget.HomeStories]: 'Patient stories',
  [EditTarget.HomeFaq]: 'Questions & answers',
  [EditTarget.HomeContact]: 'Visit or reach us',
  [EditTarget.AboutIntro]: 'Heading & mission',
  [EditTarget.AboutValues]: 'Core values',
  [EditTarget.AboutJourney]: 'Timeline',
  [EditTarget.SpecialitiesIntro]: 'Page heading',
  [EditTarget.SpecialitiesList]: 'Specialities',
  [EditTarget.ContactIntro]: 'Page heading',
  [EditTarget.ContactDetails]: 'Contact details & hours',
}

/** Attributes the preview's edit overlay looks for. */
export const EDIT_ATTR = {
  target: 'data-edit',
  label: 'data-edit-label',
  readOnly: 'data-edit-readonly',
} as const

/** Messages between the editor and the preview frame (both same-origin; origin is checked on both sides). */
export enum PreviewMessage {
  /** Preview → editor: a part was clicked. `{ type, target }` */
  Edit = 'lmah:edit',
  /** Preview → editor: the page finished (re)rendering. */
  Ready = 'lmah:ready',
  /** Editor → preview: re-render with the latest drafts, keeping the scroll position. */
  Refresh = 'lmah:refresh',
  /** Editor → preview: outline this part and scroll it into view. `{ type, target }` (null clears) */
  Select = 'lmah:select',
}

/** Chip text on parts the user can see but not change. */
export const EDIT_VIEW_ONLY = 'View only'
