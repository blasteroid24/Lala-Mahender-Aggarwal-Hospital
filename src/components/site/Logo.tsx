import { cn } from '@/lib/utils'
import { BRAND_ASSETS, LOGO_EMBLEM_SIZE_PX } from '@/constants/brand'
import type { LogoMarkProps } from '@/types/logo'

/** The hospital emblem. Decorative: the surrounding link or text carries the name. */
export function LogoMark({ className, src }: LogoMarkProps) {
  return (
    <img
      src={src || BRAND_ASSETS.emblem}
      width={LOGO_EMBLEM_SIZE_PX}
      height={LOGO_EMBLEM_SIZE_PX}
      alt=""
      decoding="async"
      className={cn('shrink-0 object-contain', className)}
    />
  )
}
