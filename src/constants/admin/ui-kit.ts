import { StatusTone } from '@/enums/admin'

/** Copy for the developer-only /admin/ui-kit page (not shown in production). */
export const UI_KIT_COPY = {
  buttons: 'Buttons',
  primary: 'Primary',
  secondary: 'Secondary',
  outline: 'Outline',
  ghost: 'Ghost',
  danger: 'Delete',
  disabled: 'Disabled',
  status: 'Badges and status',
  feedback: 'Loading and empty states',
  emptyTitle: 'No patient stories yet',
  emptyDescription: 'Add a patient story and it appears on the homepage.',
  emptyAction: 'Add patient story',
} as const

export const UI_KIT_PILLS = [
  { tone: StatusTone.Success, label: 'Live' },
  { tone: StatusTone.Warning, label: 'Unpublished' },
  { tone: StatusTone.Danger, label: 'Failed' },
  { tone: StatusTone.Info, label: 'Edited' },
  { tone: StatusTone.Neutral, label: 'Hidden' },
] as const
