import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { StatTileProps } from '@/types/admin/ui'

/** A glass card with one number: label, value, hint. Links to its screen when `href` is set. */
export function StatTile({ label, value, hint, icon: Icon, href }: StatTileProps) {
  const body = (
    <Card className={cn('h-full gap-3 px-5 py-5', href && 'transition-colors group-hover/tile:bg-glass-3')}>
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-sm font-medium">{label}</span>
        <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-4" aria-hidden />
        </span>
      </div>
      <p className="font-heading text-3xl font-bold tabular-nums">{value}</p>
      <p className="flex items-center gap-1 text-xs text-muted-foreground">
        {hint}
        {href && (
          <ArrowUpRight
            className="ml-auto size-4 opacity-0 transition-opacity group-hover/tile:opacity-100"
            aria-hidden
          />
        )}
      </p>
    </Card>
  )
  if (!href) return body
  return (
    <Link href={href} className="group/tile block rounded-2xl">
      {body}
    </Link>
  )
}
