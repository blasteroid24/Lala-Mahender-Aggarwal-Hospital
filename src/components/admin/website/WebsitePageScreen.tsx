import Link from 'next/link'
import { ArrowRight, ExternalLink, Eye, Pencil } from 'lucide-react'
import { StatusPill } from '@/components/admin/StatusPill'
import { Button } from '@/components/ui/button'
import { WEBSITE_COPY } from '@/constants/admin/website'
import { StatusTone } from '@/enums/admin'
import type { WebsitePageScreenProps } from '@/types/admin/website'

/** A website page as a list of its parts, top to bottom: each with Edit and Preview. */
export function WebsitePageScreen({ config, rows }: WebsitePageScreenProps) {
  return (
    <div className="flex flex-col gap-5">
      <section
        aria-labelledby="page-sections"
        className="glass glass-hero flex flex-col gap-5 rounded-[1.75rem] p-5 md:p-6"
      >
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id="page-sections" className="font-heading text-lg font-bold">
              {WEBSITE_COPY.sectionsTitle(config.title)}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{WEBSITE_COPY.sectionsHint}</p>
          </div>
          <Button
            variant="outline"
            className="rounded-full"
            nativeButton={false}
            render={<a href={config.publicPath} target="_blank" rel="noreferrer" />}
          >
            {WEBSITE_COPY.viewPage} <ExternalLink aria-hidden />
          </Button>
        </header>
        <ol className="flex flex-col gap-2.5">
          {rows.map((row, index) => (
            <li
              key={row.section}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-glass-border bg-glass-1 p-4 transition-colors hover:bg-glass-3"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-glass-3 text-primary ring-1 ring-glass-border">
                <row.icon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 font-semibold">
                  <span className="text-xs font-medium text-muted-foreground tabular-nums">{index + 1}.</span>
                  {row.title}
                  {row.status && <StatusPill tone={StatusTone.Neutral}>{row.status}</StatusPill>}
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">{row.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  nativeButton={false}
                  render={<a href={row.previewHref} target="_blank" rel="noreferrer" />}
                >
                  <Eye aria-hidden /> {WEBSITE_COPY.preview}
                </Button>
                <Button size="sm" className="rounded-full px-4" nativeButton={false} render={<Link href={row.href} />}>
                  <Pencil aria-hidden /> {WEBSITE_COPY.edit}
                  <span className="sr-only">{row.title}</span>
                </Button>
              </div>
            </li>
          ))}
        </ol>
      </section>
      {config.note && (
        <section className="glass flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] p-5">
          <p className="max-w-xl text-sm text-muted-foreground">{config.note.text}</p>
          <Button
            variant="outline"
            className="rounded-full"
            nativeButton={false}
            render={<Link href={config.note.href} />}
          >
            {config.note.label} <ArrowRight aria-hidden />
          </Button>
        </section>
      )}
    </div>
  )
}
