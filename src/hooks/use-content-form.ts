'use client'

import { useForm, type FieldValues } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { FormSchema } from '@/types/admin/editor'

/** A react-hook-form form validated by a shared content schema (the same one the server action uses). */
export function useContentForm(schema: FormSchema, defaultValues: FieldValues) {
  return useForm<FieldValues>({ resolver: zodResolver(schema), defaultValues, mode: 'onTouched' })
}
