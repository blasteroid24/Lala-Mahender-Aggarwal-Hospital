'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { FormField } from '@/components/admin/FormField'
import { useFieldError } from '@/hooks/use-field-error'
import type { NumberFieldProps } from '@/types/admin/fields'
import { useFieldId } from './FormIds'

/** Whole-number input; the form receives a number (empty becomes NaN and fails validation). */
export function NumberField({ name, label, hint, min, max }: NumberFieldProps) {
  const { register } = useFormContext()
  const id = useFieldId(name)
  const error = useFieldError(name)
  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error}>
      <Input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        aria-invalid={Boolean(error)}
        {...register(name, { valueAsNumber: true })}
      />
    </FormField>
  )
}
