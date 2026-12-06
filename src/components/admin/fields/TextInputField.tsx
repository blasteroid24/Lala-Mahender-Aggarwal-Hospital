'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FormField } from '@/components/admin/FormField'
import { useFieldError } from '@/hooks/use-field-error'
import type { TextInputFieldProps } from '@/types/admin/fields'
import { useFieldId } from './FormIds'

/** Text input or textarea bound to the surrounding form. */
export function TextInputField({
  name,
  label,
  hint,
  rows,
  type = 'text',
  placeholder,
  inputMode,
}: TextInputFieldProps) {
  const { register } = useFormContext()
  const id = useFieldId(name)
  const error = useFieldError(name)
  const shared = { id, placeholder, 'aria-invalid': Boolean(error), ...register(name) }
  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error}>
      {rows ? (
        <Textarea rows={rows} {...shared} />
      ) : (
        <Input type={type} inputMode={inputMode} autoComplete="off" {...shared} />
      )}
    </FormField>
  )
}
