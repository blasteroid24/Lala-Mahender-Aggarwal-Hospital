'use client'

import { useMemo } from 'react'
import { createColumnHelper } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { DataTable } from '@/components/admin/data-table/DataTable'
import { SortableHeader } from '@/components/admin/data-table/SortableHeader'
import { StatusPill } from '@/components/admin/StatusPill'
import { UserAvatar } from '@/components/admin/shell/UserAvatar'
import { ROLE_LABELS, USER_STATUS_META, USERS_COPY } from '@/constants/admin/users'
import { AdminUserStatus, RolePreset, UserColumn } from '@/enums/admin'
import { formatDateTime } from '@/lib/admin-format'
import type { DataTableFeatures, DataTableFilter } from '@/types/admin/data-table'
import type { AdminUser, UsersTableProps } from '@/types/admin/users'
import { InviteUserDialog } from './InviteUserDialog'
import { UserPermissionsSummary } from './UserPermissionsSummary'
import { UserRowActions } from './UserRowActions'

const columnHelper = createColumnHelper<DataTableFeatures, AdminUser>()

const columnsFor = (currentUserId: string) =>
  columnHelper.columns([
    // Name + email in one searchable value; the cell shows them on two lines
    columnHelper.accessor((user) => `${user.name} ${user.email}`, {
      id: UserColumn.Name,
      sortFn: 'text',
      header: ({ column }) => (
        <SortableHeader
          label={USERS_COPY.columns.name}
          sorted={column.getIsSorted()}
          onToggle={() => column.toggleSorting()}
        />
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <UserAvatar name={row.original.name} />
          <div className="min-w-0">
            <p className="truncate font-medium">{row.original.name}</p>
            <p className="truncate text-xs text-muted-foreground">{row.original.email}</p>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor('role', {
      id: UserColumn.Role,
      filterFn: 'equalsString',
      enableSorting: false,
      header: USERS_COPY.columns.role,
      cell: ({ getValue }) => <Badge variant="secondary">{ROLE_LABELS[getValue()]}</Badge>,
    }),
    columnHelper.accessor('status', {
      id: UserColumn.Status,
      filterFn: 'equalsString',
      enableSorting: false,
      header: USERS_COPY.columns.status,
      cell: ({ getValue }) => {
        const { label, tone } = USER_STATUS_META[getValue()]
        return <StatusPill tone={tone}>{label}</StatusPill>
      },
    }),
    columnHelper.accessor((user) => user.lastActiveAt ?? '', {
      id: UserColumn.LastActive,
      sortFn: 'text',
      enableGlobalFilter: false,
      header: ({ column }) => (
        <SortableHeader
          label={USERS_COPY.columns.lastActive}
          sorted={column.getIsSorted()}
          onToggle={() => column.toggleSorting()}
        />
      ),
      cell: ({ getValue }) => {
        const iso = getValue()
        return (
          <span className="whitespace-nowrap text-muted-foreground">
            {iso ? formatDateTime(iso) : USERS_COPY.neverSignedIn}
          </span>
        )
      },
    }),
    columnHelper.display({
      id: UserColumn.Actions,
      cell: ({ row }) => <UserRowActions user={row.original} isSelf={row.original.id === currentUserId} />,
    }),
  ])

const FILTERS: DataTableFilter[] = [
  {
    columnId: UserColumn.Role,
    allLabel: USERS_COPY.allRoles,
    options: Object.values(RolePreset).map((role) => ({ value: role, label: ROLE_LABELS[role] })),
  },
  {
    columnId: UserColumn.Status,
    allLabel: USERS_COPY.allStatuses,
    options: Object.values(AdminUserStatus).map((status) => ({ value: status, label: USER_STATUS_META[status].label })),
  },
]

// Module-level so the table gets the same functions on every render
const getRowId = (user: AdminUser) => user.id
const renderExpanded = (user: AdminUser) => <UserPermissionsSummary user={user} />

/** Users screen: everyone who can sign in, with filters, row actions and per-user permissions. */
export function UsersTable({ users, currentUserId }: UsersTableProps) {
  const columns = useMemo(() => columnsFor(currentUserId), [currentUserId])
  return (
    <DataTable
      data={users}
      columns={columns}
      getRowId={getRowId}
      searchPlaceholder={USERS_COPY.searchPlaceholder}
      filters={FILTERS}
      toolbarAction={<InviteUserDialog />}
      renderExpanded={renderExpanded}
    />
  )
}
