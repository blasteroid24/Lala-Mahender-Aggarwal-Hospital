import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import type { FormFieldProps } from '@/types/admin/ui'

/** Label, control, hint and error for one form input. The hint says where the value appears on the site. */
export function FormField({ label, htmlFor, hint, error, children }: FormFieldProps) {
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>
      {children}
      {hint && !error && <FieldDescription>{hint}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  )
}
