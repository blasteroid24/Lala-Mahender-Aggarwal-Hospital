'use client'

import { Controller, useFormContext } from 'react-hook-form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FormField } from '@/components/admin/FormField'
import { useFieldError } from '@/hooks/use-field-error'
import type { SelectFieldProps } from '@/types/admin/fields'
import { useFieldId } from './FormIds'

/** A choice from a fixed list (layouts, icons, link actions …), optionally with an icon per option. */
export function SelectField({ name, label, hint, options }: SelectFieldProps) {
  const { control } = useFormContext()
  const id = useFieldId(name)
  const error = useFieldError(name)
  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select items={options} value={field.value} onValueChange={(value) => value && field.onChange(value)}>
            <SelectTrigger id={id} className="w-full" aria-invalid={Boolean(error)} onBlur={field.onBlur}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map(({ value, label: optionLabel, icon: Icon }) => (
                <SelectItem key={value} value={value}>
                  {Icon && <Icon aria-hidden />}
                  {optionLabel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </FormField>
  )
}
