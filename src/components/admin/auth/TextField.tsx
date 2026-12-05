import { Input } from '@/components/ui/input'
import { FormField } from '@/components/admin/FormField'
import type { TextFieldProps } from '@/types/admin/auth'

/** Label + input wired to react-hook-form, with hint and error. */
export function TextField({ id, label, type, autoComplete, registration, error, hint }: TextFieldProps) {
  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error}>
      <Input id={id} type={type} autoComplete={autoComplete} aria-invalid={Boolean(error)} {...registration} />
    </FormField>
  )
}
