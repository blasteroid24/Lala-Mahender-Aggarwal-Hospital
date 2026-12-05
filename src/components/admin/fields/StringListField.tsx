'use client'

import { Controller, useFormContext } from 'react-hook-form'
import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldDescription, FieldError, FieldLegend, FieldSet } from '@/components/ui/field'
import { LIST_FIELD_COPY } from '@/constants/admin/editor'
import { useFieldError } from '@/hooks/use-field-error'
import type { StringListFieldProps } from '@/types/admin/fields'
import { useFieldId } from './FormIds'

/** A short list of one-line texts (e.g. speciality highlights): add, edit, remove. */
export function StringListField({ name, label, hint, max, itemLabel, addLabel }: StringListFieldProps) {
  const { control } = useFormContext()
  const id = useFieldId(name)
  const error = useFieldError(name)
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const items: string[] = field.value ?? []
        const update = (next: string[]) => field.onChange(next)
        return (
          <FieldSet data-invalid={fieldState.invalid || undefined}>
            <FieldLegend variant="label">{label}</FieldLegend>
            {hint && <FieldDescription>{hint}</FieldDescription>}
            <ul className="flex flex-col gap-2">
              {items.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <Input
                    id={`${id}-${index}`}
                    aria-label={itemLabel(index + 1)}
                    value={item}
                    onChange={(event) => update(items.map((old, i) => (i === index ? event.target.value : old)))}
                    onBlur={field.onBlur}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={LIST_FIELD_COPY.remove(itemLabel(index + 1))}
                    onClick={() => update(items.filter((_, i) => i !== index))}
                  >
                    <X aria-hidden />
                  </Button>
                </li>
              ))}
            </ul>
            {items.length < max && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="self-start"
                onClick={() => update([...items, ''])}
              >
                <Plus aria-hidden /> {addLabel}
              </Button>
            )}
            <FieldError>{error}</FieldError>
          </FieldSet>
        )
      }}
    />
  )
}
