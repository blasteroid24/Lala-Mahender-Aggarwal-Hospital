'use client'

import { Controller, useFormContext } from 'react-hook-form'
import { FieldDescription, FieldError, FieldLabel, Field } from '@/components/ui/field'
import { useFieldError } from '@/hooks/use-field-error'
import type { BaseFieldProps } from '@/types/admin/fields'
import { useFieldId } from './FormIds'
import { RichTextEditor } from './RichTextEditor'

export function RichTextField({ name, label, hint }: BaseFieldProps) {
  const { control } = useFormContext()
  const id = useFieldId(name)
  const error = useFieldError(name)
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <RichTextEditor id={id} value={field.value} onChange={field.onChange} isInvalid={Boolean(error)} />
        )}
      />
      {hint && !error && <FieldDescription>{hint}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  )
}
