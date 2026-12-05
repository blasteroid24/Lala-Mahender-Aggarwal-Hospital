'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { LogoMark } from '@/components/site/Logo'
import { PageHeader } from '@/components/admin/PageHeader'
import { adminPageMeta } from '@/constants/admin/navigation'
import { ADMIN_PANEL_LABEL, ADMIN_SHELL_LABELS } from '@/constants/admin/shell'
import { AdminRoute } from '@/enums/admin'
import type { AdminTopBarProps } from '@/types/admin/shell'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'

/** Comes forward right after the sidebar in the sign-in intro (admin.css). */
const INTRO_ORDER = { '--intro-order': 1 } as CSSProperties

/** No bar (D-050): the brand, the sidebar toggle and the page's name sit straight on the backdrop; theme and account
 *  are one small floating glass pill on the right. */
export function AdminTopBar({ user, brandName }: AdminTopBarProps) {
  const { title, description } = adminPageMeta(usePathname())
  return (
    <header data-intro-item style={INTRO_ORDER} className="relative z-20 flex min-h-18 items-center gap-3 px-3 md:px-4">
      <Link
        href={AdminRoute.Overview}
        className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-white p-0.5 shadow-glass ring-1 ring-black/5">
          <LogoMark className="size-8" />
        </span>
        <span className="hidden flex-col leading-tight lg:flex">
          <span className="font-heading text-sm font-bold">{brandName}</span>
          <span className="text-xs text-muted-foreground">{ADMIN_PANEL_LABEL}</span>
        </span>
      </Link>
      <SidebarTrigger aria-label={ADMIN_SHELL_LABELS.toggleSidebar} className="rounded-full" />
      <span className="h-6 w-px bg-border" aria-hidden />
      <PageHeader title={title} description={description} />
      <div className="glass ml-auto flex items-center gap-1 rounded-full p-1">
        <ThemeToggle />
        <UserMenu user={user} />
      </div>
    </header>
  )
}
