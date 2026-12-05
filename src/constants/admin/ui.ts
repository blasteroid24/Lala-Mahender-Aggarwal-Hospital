import { StatusTone } from '@/enums/admin'

/** Tinted background + readable text for each status tone (contrast checked in both themes). */
export const STATUS_TONE_CLASSES: Record<StatusTone, string> = {
  [StatusTone.Success]: 'bg-success/12 text-success ring-success/25',
  [StatusTone.Warning]: 'bg-warning/12 text-warning ring-warning/25',
  [StatusTone.Danger]: 'bg-destructive/12 text-destructive ring-destructive/25',
  [StatusTone.Info]: 'bg-info/12 text-info ring-info/25',
  [StatusTone.Neutral]: 'bg-muted text-muted-foreground ring-border',
}

export const UI_COPY = {
  cancel: 'Cancel',
  imagePicker: {
    choose: 'Choose image',
    hint: 'Pick from the media library or upload a new one.',
  },
  sortable: {
    dragHandle: (label: string) => `Reorder ${label}`,
  },
} as const
