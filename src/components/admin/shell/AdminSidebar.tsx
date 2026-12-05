'use client'

import { useCallback, useMemo, useState } from 'react'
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
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import { ADMIN_NAV } from '@/constants/admin/navigation'
import { ADMIN_SHELL_LABELS } from '@/constants/admin/shell'
import { useSignOut } from '@/hooks/use-sign-out'
import { LayoutGroup } from 'motion/react'
import type { AdminSidebarProps } from '@/types/admin/shell'
import { NAV_ITEM_CLASS } from './nav-styles'
import { NavHighlight } from './NavHighlight'

/** Below the top row and only as tall as its menu, so the backdrop shows above and below it (D-050). */
const FLOATING_CARD_CLASS = 'top-18 bottom-auto h-auto max-h-[calc(100svh-5.5rem)] pl-3'

/** Floating glass sidebar: the sections this user may open, sign out. Collapses to an icon rail; a drawer on mobile.
 *  The brand lives in the top bar. */
export function AdminSidebar({ allowedRoutes }: AdminSidebarProps) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  const signOut = useSignOut()
  // The mobile drawer stays open across client navigations unless a link closes it
  const closeDrawer = useCallback(() => setOpenMobile(false), [setOpenMobile])
  const [hovered, setHovered] = useState<string | null>(null)
  // The clicked item lights up straight away; it gives way to the real path once the new page is shown
  const [clicked, setClicked] = useState<{ href: string; from: string } | null>(null)
  const activePath = clicked && clicked.from === pathname ? clicked.href : pathname
  // Rebuilt only when the user's access changes, not on every navigation
  const sections = useMemo(
    () =>
      ADMIN_NAV.map((section) => ({
        ...section,
        entries: section.entries.filter((entry) => allowedRoutes.includes(entry.href)),
      })).filter((section) => section.entries.length > 0),
    [allowedRoutes],
  )

  return (
    <Sidebar collapsible="icon" variant="floating" className={FLOATING_CARD_CLASS}>
      <SidebarContent onPointerLeave={() => setHovered(null)}>
        <LayoutGroup id="admin-nav">
          {sections.map((section) => (
            <SidebarGroup key={section.group}>
              {section.label && <SidebarGroupLabel>{section.label}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu>
                  {section.entries.map((entry) => (
                    <SidebarMenuItem key={entry.href}>
                      <SidebarMenuButton
                        render={
                          <Link
                            href={entry.href}
                            onClick={() => {
                              setClicked({ href: entry.href, from: pathname })
                              closeDrawer()
                            }}
                          />
                        }
                        isActive={activePath === entry.href}
                        tooltip={entry.title}
                        aria-current={pathname === entry.href ? 'page' : undefined}
                        className={NAV_ITEM_CLASS}
                        onPointerEnter={() => setHovered(entry.href)}
                      >
                        <NavHighlight isActive={activePath === entry.href} isHovered={hovered === entry.href} />
                        <entry.icon aria-hidden />
                        <span>{entry.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </LayoutGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={signOut}
              tooltip={ADMIN_SHELL_LABELS.signOut}
              className="h-9 rounded-xl transition-colors [&>svg]:transition-transform [&>svg]:duration-200 hover:[&>svg]:translate-x-0.5"
            >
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
