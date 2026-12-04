import { LogoMark } from '@/components/site/Logo'
import { LOADING_LABEL } from '@/constants/loading'

/**
 * Full-area loading state: the emblem inside a spinning navy/coral ring.
 * Fades in after a short delay so fast navigations don't flash it.
 */
export function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="grid min-h-[60vh] animate-in place-items-center bg-white delay-300 duration-300 fill-mode-both fade-in"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative grid size-20 place-items-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-4 border-navy-100 border-t-coral-500 motion-reduce:animate-[spin_3s_linear_infinite]"
          />
          <LogoMark className="size-11" />
        </div>
        <p className="text-sm font-medium text-navy-900/70">{LOADING_LABEL}</p>
      </div>
    </div>
  )
}
