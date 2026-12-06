'use client'

import { createContext, useContext } from 'react'
import type { FormIdsProviderProps } from '@/types/admin/fields'

const FormIdsContext = createContext('field')

/** Gives every field of one form its own id prefix: Next keeps the previous screen mounted, so ids must not repeat
 *  across forms. */
export function FormIdsProvider({ prefix, children }: FormIdsProviderProps) {
  return <FormIdsContext.Provider value={prefix}>{children}</FormIdsContext.Provider>
}

/** `prefix-ctas-0-label` for the field `ctas.0.label`. */
export function useFieldId(name: string) {
  return `${useContext(FormIdsContext)}-${name.replaceAll('.', '-')}`
}
