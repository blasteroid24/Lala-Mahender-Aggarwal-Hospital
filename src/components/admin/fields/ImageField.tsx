'use client'

import { useState } from 'react'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { ImagePlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FieldDescription, FieldError, FieldLegend, FieldSet } from '@/components/ui/field'
import { ImagePickerDialog } from '@/components/admin/media/ImagePickerDialog'
import { IMAGE_FIELD_COPY } from '@/constants/admin/editor'
import { useFieldError } from '@/hooks/use-field-error'
import type { MediaPreview } from '@/types/admin/content'
import type { ImageFieldProps } from '@/types/admin/fields'
import { FocalPointPicker } from './FocalPointPicker'
import { useFieldId } from './FormIds'

/** An image from the media library (the form stores its id), with an optional focal point. */
export function ImageField({ name, label, hint, module, previews, focus }: ImageFieldProps) {
  const { control, setValue } = useFormContext()
  const id = useFieldId(name)
  const error = useFieldError(name)
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [picked, setPicked] = useState<Record<string, MediaPreview>>({})
  // Without a focal point these just watch the image field itself and go unused
  const focusX: number = useWatch({ control, name: focus?.x ?? name })
  const focusY: number = useWatch({ control, name: focus?.y ?? name })

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const imageId: string | null = field.value
        const preview = imageId ? (picked[imageId] ?? previews[imageId] ?? null) : null
        return (
          <FieldSet id={id} data-invalid={error ? true : undefined}>
            <FieldLegend variant="label">{label}</FieldLegend>
            {preview && focus ? (
              <FocalPointPicker
                image={preview}
                x={focusX}
                y={focusY}
                onChange={(x, y) => {
                  setValue(focus.x, x, { shouldDirty: true })
                  setValue(focus.y, y, { shouldDirty: true })
                }}
              />
            ) : preview ? (
              <img
                src={preview.src}
                alt={preview.alt}
                width={preview.width}
                height={preview.height}
                className="aspect-video w-full max-w-sm rounded-xl object-cover ring-1 ring-glass-border"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPickerOpen(true)}
                className="flex aspect-video w-full max-w-sm flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-input bg-glass-3 text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
              >
                <ImagePlus className="size-6" aria-hidden />
                <span className="text-sm font-medium">{IMAGE_FIELD_COPY.choose}</span>
              </button>
            )}
            {preview && (
              <div className="flex gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsPickerOpen(true)}>
                  {IMAGE_FIELD_COPY.change}
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => field.onChange(null)}>
                  {IMAGE_FIELD_COPY.remove}
                </Button>
              </div>
            )}
            {hint && !error && <FieldDescription>{hint}</FieldDescription>}
            <FieldError>{error}</FieldError>
            <ImagePickerDialog
              open={isPickerOpen}
              onOpenChange={setIsPickerOpen}
              module={module}
              onPick={(media) => {
                setPicked((current) => ({ ...current, [media.id]: media }))
                field.onChange(media.id)
              }}
            />
          </FieldSet>
        )
      }}
    />
  )
}
