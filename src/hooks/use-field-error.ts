'use client'

import { get, useFormContext } from 'react-hook-form'

/** The first message in an error, looking inside nested errors (e.g. a rich-text field or a list of buttons). */
function firstMessage(error: unknown): string | undefined {
  if (!error || typeof error !== 'object') return undefined
  if ('message' in error && typeof error.message === 'string' && error.message) return error.message
  for (const child of Object.values(error)) {
    if (child === error) continue
    const message = typeof child === 'object' ? firstMessage(child) : undefined
    if (message) return message
  }
  return undefined
}

/** The validation message of one field (dot path) in the surrounding form, if any. */
export function useFieldError(name: string): string | undefined {
  const {
    formState: { errors },
  } = useFormContext()
  return firstMessage(get(errors, name))
}
