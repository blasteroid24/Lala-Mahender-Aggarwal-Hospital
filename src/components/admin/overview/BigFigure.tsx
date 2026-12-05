import type { BigFigureProps } from '@/types/admin/overview'

/** A very large number with a two-line caption beside it ("60 % landed / of 35 touched"). */
export function BigFigure({ value, line1, line2 }: BigFigureProps) {
  return (
    <p className="flex items-center gap-3">
      <span className="font-heading text-6xl leading-none font-bold tracking-tight tabular-nums md:text-7xl">
        {value}
      </span>
      <span className="flex flex-col text-base leading-snug text-white/80">
        <span>{line1}</span>
        <span>{line2}</span>
      </span>
    </p>
  )
}
