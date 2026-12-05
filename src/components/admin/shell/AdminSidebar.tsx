'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import { LogoMark } from '@/components/site/Logo'
import { ADMIN_NAV } from '@/constants/admin/navigation'
import { ADMIN_PANEL_LABEL, ADMIN_SHELL_LABELS } from '@/constants/admin/shell'
import { AdminRoute } from '@/enums/admin'
import { useSignOut } from '@/hooks/use-sign-out'
import type { AdminSidebarProps } from '@/types/admin/shell'

/** Roomier items; the active one is a soft pill with a hairline ring in the accent colour. */
const NAV_ITEM_CLASS =
  'h-9 rounded-xl data-active:bg-primary/12 data-active:text-primary data-active:ring-1 data-active:ring-primary/25'

/** Glass sidebar: brand, the sections this user may open, sign out. Collapses to an icon rail; a drawer on mobile. */
export function AdminSidebar({ brandName, allowedRoutes }: AdminSidebarProps) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  const signOut = useSignOut()
  // The mobile drawer stays open across client navigations unless a link closes it
  const closeDrawer = () => setOpenMobile(false)
  const sections = ADMIN_NAV.map((section) => ({
    ...section,
    items: section.items.filter((item) => allowedRoutes.includes(item.href)),
  })).filter((section) => section.items.length > 0)

  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={<Link href={AdminRoute.Overview} onClick={closeDrawer} />}
              tooltip={brandName}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white p-0.5 shadow-sm ring-1 ring-black/5">
                <LogoMark className="size-7" />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate font-heading text-sm font-bold">{brandName}</span>
                <span className="truncate text-xs text-muted-foreground">{ADMIN_PANEL_LABEL}</span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {sections.map((section) => (
          <SidebarGroup key={section.group}>
            <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map(({ href, title, icon: Icon, isReady }) => (
                  <SidebarMenuItem key={href}>
                    {isReady ? (
                      <SidebarMenuButton
                        render={<Link href={href} onClick={closeDrawer} />}
                        isActive={pathname === href}
                        tooltip={title}
                        aria-current={pathname === href ? 'page' : undefined}
                        className={NAV_ITEM_CLASS}
                      >
                        <Icon aria-hidden />
                        <span>{title}</span>
                      </SidebarMenuButton>
                    ) : (
                      // Not built yet: dimmed, no badge (less noise); the tooltip and screen-reader text say "Soon"
                      <SidebarMenuButton
                        aria-disabled
                        tooltip={`${title} · ${ADMIN_SHELL_LABELS.soon}`}
                        title={ADMIN_SHELL_LABELS.soonHint}
                        className={`${NAV_ITEM_CLASS} cursor-default opacity-50 hover:bg-transparent`}
                      >
                        <Icon aria-hidden />
                        <span>{title}</span>
                        <span className="sr-only">({ADMIN_SHELL_LABELS.soon})</span>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={signOut} tooltip={ADMIN_SHELL_LABELS.signOut}>
              <LogOut aria-hidden />
              <span>{ADMIN_SHELL_LABELS.signOut}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
