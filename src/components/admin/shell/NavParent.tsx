'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'
import type { NavParentProps } from '@/types/admin/shell'
import { NAV_ITEM_CLASS } from './nav-styles'

/** A sidebar item that opens to show its pages. Starts open when one of them is the current page. */
export function NavParent({ item, pathname, onNavigate }: NavParentProps) {
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const hasCurrentChild = item.children.some((child) => isCurrent(child.href))
  const [isOpen, setOpen] = useState(hasCurrentChild)
  const { state, setOpen: setSidebarOpen, isMobile } = useSidebar()
  const isRail = state === 'collapsed' && !isMobile
  const listId = `nav-${item.parent}`

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={item.title}
        aria-expanded={isOpen}
        aria-controls={listId}
        isActive={isRail && hasCurrentChild}
        className={NAV_ITEM_CLASS}
        onClick={() => {
          // On the icon rail the children have nowhere to show: widen the sidebar and open the item
          if (isRail) {
            setSidebarOpen(true)
            setOpen(true)
            return
          }
          setOpen((open) => !open)
        }}
      >
        <item.icon aria-hidden />
        <span>{item.title}</span>
        <ChevronRight aria-hidden className={cn('ml-auto transition-transform duration-200', isOpen && 'rotate-90')} />
      </SidebarMenuButton>
      {isOpen && (
        <SidebarMenuSub id={listId}>
          {item.children.map((child) => (
            <SidebarMenuSubItem key={child.href}>
              <SidebarMenuSubButton
                render={<Link href={child.href} onClick={onNavigate} />}
                isActive={isCurrent(child.href)}
                aria-current={pathname === child.href ? 'page' : undefined}
                className="h-8 rounded-lg data-active:bg-primary/12 data-active:text-primary"
              >
                <child.icon aria-hidden />
                <span>{child.title}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      )}
    </SidebarMenuItem>
  )
}
