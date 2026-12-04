import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { hospital } from '@/data/site'
import { BRAND_ASSETS, LOGO_EMBLEM_SIZE_PX } from '@/constants/brand'
import type { LogoMarkProps } from '@/types/logo'

type LogoProps = {
  tone?: 'dark' | 'light'
  className?: string
}

/** The hospital emblem. Decorative: the surrounding link or text carries the name. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <img
      src={BRAND_ASSETS.emblem}
      width={LOGO_EMBLEM_SIZE_PX}
      height={LOGO_EMBLEM_SIZE_PX}
      alt=""
      decoding="async"
      className={cn('shrink-0 object-contain', className)}
    />
  )
}

export function Logo({ tone = 'dark', className }: LogoProps) {
  const light = tone === 'light'
  return (
    <Link to="/" className={cn('flex items-center gap-3', className)} aria-label={`${hospital.name} — Home`}>
      <LogoMark className={cn('size-11', light && 'rounded-xl bg-white p-1')} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-[15px] font-bold tracking-tight sm:text-base',
            light ? 'text-white' : 'text-ink',
          )}
        >
          <span className="sm:hidden">{hospital.shortName}</span>
          <span className="hidden sm:inline">{hospital.name}</span>
        </span>
        <span
          className={cn(
            'mt-1 text-[10px] font-semibold tracking-[0.22em] uppercase',
            light ? 'text-brand-200' : 'text-brand-600',
          )}
        >
          {hospital.tagline}
        </span>
      </span>
    </Link>
  )
}
