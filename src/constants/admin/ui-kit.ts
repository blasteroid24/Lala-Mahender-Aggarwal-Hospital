import { CircleHelp, Images, Stethoscope } from 'lucide-react'
import type { StatTileProps } from '@/types/admin/ui'
import { StatusTone } from '@/enums/admin'
import type { SortableItem } from '@/types/admin/ui'

/** Copy for the developer-only /admin/ui-kit page (not shown in production). */
export const UI_KIT_COPY = {
  buttons: 'Buttons',
  primary: 'Primary',
  secondary: 'Secondary',
  outline: 'Outline',
  ghost: 'Ghost',
  danger: 'Delete',
  disabled: 'Disabled',
  inputs: 'Form controls',
  fieldLabel: 'Heading',
  fieldHint: 'Shown in large type at the top of the slide.',
  fieldError: 'Every slide needs a heading.',
  textareaLabel: 'Body text',
  selectLabel: 'Tone',
  selectOptions: [
    { value: 'dark', label: 'Dark image, light text' },
    { value: 'light', label: 'Light image, dark text' },
  ],
  switchLabel: 'Show on the website',
  checkboxLabel: 'Open in a new tab',
  radioLabel: 'Button action',
  radioOptions: [
    { value: 'call', label: 'Call' },
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'link', label: 'Link to a page' },
  ],
  status: 'Badges and status',
  overlays: 'Dialogs, sheets, menus, toasts',
  openDialog: 'Open dialog',
  dialogTitle: 'Edit FAQ',
  dialogDescription: 'Dialogs hold short forms; longer editors open in a sheet.',
  openSheet: 'Open sheet',
  sheetTitle: 'History',
  sheetDescription: 'The last 10 versions of this item.',
  openConfirm: 'Delete item',
  confirmTitle: 'Delete this FAQ?',
  confirmDescription: 'It disappears from the website straight away.',
  tooltipTrigger: 'Hover or focus me',
  tooltip: 'Tooltips explain icon-only buttons.',
  toast: 'Show toast',
  toastTitle: 'Saved',
  toastDescription: 'The website updates within a few seconds.',
  tabs: 'Tabs',
  tabItems: [
    { value: 'content', label: 'Content', body: 'Tabs split long editors into parts.' },
    { value: 'seo', label: 'SEO', body: 'Each tab keeps its own unsaved changes.' },
  ],
  feedback: 'Loading and empty states',
  emptyTitle: 'No testimonials yet',
  emptyDescription: 'Add a patient story and it appears on the homepage.',
  emptyAction: 'Add testimonial',
  media: 'Images and ordering',
  imageLabel: 'Slide image',
  stats: 'Stat tiles',
} as const

export const UI_KIT_PILLS = [
  { tone: StatusTone.Success, label: 'Live' },
  { tone: StatusTone.Warning, label: 'Invited' },
  { tone: StatusTone.Danger, label: 'Failed' },
  { tone: StatusTone.Info, label: 'Edited' },
  { tone: StatusTone.Neutral, label: 'Hidden' },
] as const

export const UI_KIT_SORTABLE_ITEMS: SortableItem[] = [
  { id: 'slide-1', label: 'Care that never sleeps', description: 'Banner' },
  { id: 'slide-2', label: 'Advanced diagnostics', description: 'Feature' },
  { id: 'slide-3', label: '24×7 Emergency', description: 'Emergency' },
]

/** Sample numbers for the StatTile / ProgressMeter demos. */
export const UI_KIT_STATS: StatTileProps[] = [
  { label: 'Specialities', value: 12, hint: 'Centres of excellence', icon: Stethoscope },
  { label: 'FAQs', value: 8, hint: 'Homepage questions', icon: CircleHelp },
  { label: 'Images', value: 8, hint: 'All have alt text', icon: Images },
]

export const UI_KIT_METER = { label: 'Images with alt text', valueLabel: '75% of 8', percent: 75 } as const
