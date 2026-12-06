'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type { ThemeProviderProps } from '@/types/admin/theme'
import { ADMIN_THEME_STORAGE_KEY } from '@/constants/admin/shell'
import { ThemeMode } from '@/enums/admin'

/** Light/dark theme for the admin panel only: a `class` on <html>. Dark until the user switches; their choice is
 *  kept in localStorage and applied before the first paint on later visits. */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={ThemeMode.Dark}
      themes={Object.values(ThemeMode)}
      enableSystem={false}
      disableTransitionOnChange
      storageKey={ADMIN_THEME_STORAGE_KEY}
    >
      {children}
    </NextThemesProvider>
  )
}
