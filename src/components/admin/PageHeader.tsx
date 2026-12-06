import type { PageHeaderProps } from '@/types/admin/ui'

/** The page's h1 and one-line description (shown in the top bar). */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="min-w-0">
      <h1 className="truncate text-base font-bold md:text-lg">{title}</h1>
      {description && <p className="hidden truncate text-xs text-muted-foreground md:block">{description}</p>}
    </div>
  )
}
