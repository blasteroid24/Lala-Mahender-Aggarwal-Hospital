'use client'

import { usePathname } from 'next/navigation'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import { PageHeader } from '@/components/admin/PageHeader'
import { adminPageMeta } from '@/constants/admin/navigation'
import { ADMIN_SHELL_LABELS } from '@/constants/admin/shell'
import type { AdminTopBarProps } from '@/types/admin/shell'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'

/** Sticky glass top bar: sidebar toggle, the page's title and description, theme and account menus. */
export function AdminTopBar({ user }: AdminTopBarProps) {
  const { title, description } = adminPageMeta(usePathname())
  return (
    <header className="glass sticky top-2 z-20 mx-2 mt-2 flex min-h-16 items-center gap-3 rounded-2xl px-3 py-2 md:mx-0 md:mr-2">
      <SidebarTrigger aria-label={ADMIN_SHELL_LABELS.toggleSidebar} />
      <Separator orientation="vertical" className="h-6" />
      <PageHeader title={title} description={description} />
      <div className="ml-auto flex items-center gap-1">
        <ThemeToggle />
        <UserMenu user={user} />
      </div>
    </header>
  )
}
