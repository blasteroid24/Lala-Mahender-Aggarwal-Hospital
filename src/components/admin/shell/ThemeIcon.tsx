import { Moon, Sun } from 'lucide-react'

/** Shows what one click switches to: a moon in light mode, a sun in dark mode. Switched by the `.dark` class, not
 *  by JS state, so it never mismatches on hydration. */
export function ThemeIcon() {
  return (
    <>
      <Moon className="dark:hidden" aria-hidden />
      <Sun className="hidden dark:block" aria-hidden />
    </>
  )
}
