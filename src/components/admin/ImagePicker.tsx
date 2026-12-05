import { ImagePlus } from 'lucide-react'
import { UI_COPY } from '@/constants/admin/ui'
import type { ImagePickerProps } from '@/types/admin/ui'

/** Placeholder for the image picker (stage 5 opens the media library from here). */
export function ImagePicker({ label, hint = UI_COPY.imagePicker.hint }: ImagePickerProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">{label}</span>
      <button
        type="button"
        disabled
        className="flex aspect-video w-full max-w-sm flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-input bg-glass-3 text-muted-foreground"
      >
        <ImagePlus className="size-6" aria-hidden />
        <span className="text-sm font-medium">{UI_COPY.imagePicker.choose}</span>
      </button>
      <p className="text-xs text-muted-foreground">{hint}</p>
    </div>
  )
}
