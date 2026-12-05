import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { AccentCardProps } from '@/types/admin/overview'

/** The one filled card on the overview, with an optional ↗ link in the corner. */
export function AccentCard({ title, href, linkLabel, children }: AccentCardProps) {
  return (
    <section className="flex flex-col gap-6 rounded-[1.75rem] p-6 accent-card md:p-7" aria-label={title}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{title}</h2>
        {href && (
          <Link
            href={href}
            aria-label={linkLabel}
            title={linkLabel}
            className="grid size-11 place-items-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white/10"
          >
            <ArrowUpRight className="size-5" aria-hidden />
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}
