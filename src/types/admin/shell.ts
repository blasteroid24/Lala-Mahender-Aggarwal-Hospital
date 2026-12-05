import type { ReactNode } from 'react'
import type { AdminRoute } from '@/enums/admin'
import type { AdminNavParentItem } from '@/types/admin/navigation'

/** The signed-in admin as the shell shows it. */
export type AdminSessionUser = { name: string; email: string; roleLabel: string }

export type AdminShellProps = { children: ReactNode }

/** `allowedRoutes`: sidebar items this user may open (computed on the server from their permissions). */
export type AdminSidebarProps = { brandName: string; allowedRoutes: AdminRoute[] }

export type AdminTopBarProps = { user: AdminSessionUser }

export type UserMenuProps = { user: AdminSessionUser }

export type AdminLayoutProps = { children: ReactNode }

export type NavParentProps = { item: AdminNavParentItem; pathname: string; onNavigate: () => void }
