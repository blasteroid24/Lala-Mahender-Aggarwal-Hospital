'use client'

import { useCallback, useMemo } from 'react'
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
import { ADMIN_NAV, isNavParent } from '@/constants/admin/navigation'
import { ADMIN_PANEL_LABEL, ADMIN_SHELL_LABELS } from '@/constants/admin/shell'
import { AdminRoute } from '@/enums/admin'
import { useSignOut } from '@/hooks/use-sign-out'
import type { AdminSidebarProps } from '@/types/admin/shell'
import { NAV_ITEM_CLASS } from './nav-styles'
import { NavParent } from './NavParent'

/** Glass sidebar: brand, the sections this user may open, sign out. Collapses to an icon rail; a drawer on mobile. */
export function AdminSidebar({ brandName, allowedRoutes }: AdminSidebarProps) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  const signOut = useSignOut()
  // The mobile drawer stays open across client navigations unless a link closes it
  const closeDrawer = useCallback(() => setOpenMobile(false), [setOpenMobile])
  // Rebuilt only when the user's access changes, not on every navigation
  const sections = useMemo(
    () =>
      ADMIN_NAV.map((section) => ({
        ...section,
        entries: section.entries
          .map((entry) =>
            isNavParent(entry)
              ? { ...entry, children: entry.children.filter((child) => allowedRoutes.includes(child.href)) }
              : entry,
          )
          .filter((entry) => (isNavParent(entry) ? entry.children.length > 0 : allowedRoutes.includes(entry.href))),
      })).filter((section) => section.entries.length > 0),
    [allowedRoutes],
  )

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
            {section.label && <SidebarGroupLabel>{section.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {section.entries.map((entry) =>
                  isNavParent(entry) ? (
                    <NavParent key={entry.parent} item={entry} pathname={pathname} onNavigate={closeDrawer} />
                  ) : (
                    <SidebarMenuItem key={entry.href}>
                      <SidebarMenuButton
                        render={<Link href={entry.href} onClick={closeDrawer} />}
                        isActive={pathname === entry.href}
                        tooltip={entry.title}
                        aria-current={pathname === entry.href ? 'page' : undefined}
                        className={NAV_ITEM_CLASS}
                      >
                        <entry.icon aria-hidden />
                        <span>{entry.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ),
                )}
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
