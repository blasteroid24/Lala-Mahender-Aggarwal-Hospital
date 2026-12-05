'use client'

import { memo } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ACCESS_LEVEL_LABELS, MODULE_ACCESS_OPTIONS } from '@/constants/admin/permissions'
import { MODULE_LABELS, USERS_COPY } from '@/constants/admin/users'
import { AdminModule, type AccessLevel } from '@/enums/admin'
import { isSuperAdmin } from '@/lib/permissions'
import type { PermissionGridProps } from '@/types/admin/users'

const MODULES = Object.values(AdminModule)
// Each section's dropdown options, built once instead of on every render
const MODULE_ITEMS = Object.fromEntries(
  MODULES.map((module) => [
    module,
    MODULE_ACCESS_OPTIONS[module].map((level) => ({ value: level, label: ACCESS_LEVEL_LABELS[level] })),
  ]),
) as Record<AdminModule, { value: AccessLevel; label: string }[]>

/** One row per section with the levels it offers. Super admins bypass it, so their grid isn't shown. Memoised:
 *  its props (react-hook-form's value and onChange) only change when the role or permissions do. */
export const PermissionGrid = memo(function PermissionGrid({ role, value, onChange, idPrefix }: PermissionGridProps) {
  if (isSuperAdmin(role)) return <p className="text-sm text-muted-foreground">{USERS_COPY.grid.superAdmin}</p>

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">{USERS_COPY.grid.legend}</legend>
      <ul className="flex flex-col divide-y divide-glass-border rounded-xl ring-1 ring-glass-border">
        {MODULES.map((module) => {
          const id = `${idPrefix}-${module}`
          const items = MODULE_ITEMS[module]
          return (
            <li key={module} className="flex items-center justify-between gap-3 px-3 py-1.5">
              <label htmlFor={id} className="text-sm">
                {MODULE_LABELS[module]}
              </label>
              {items.length === 1 ? (
                <span id={id} className="text-sm text-muted-foreground">
                  {USERS_COPY.grid.fixed}: {ACCESS_LEVEL_LABELS[value[module]]}
                </span>
              ) : (
                <Select
                  items={items}
                  value={value[module]}
                  onValueChange={(level) => level && onChange({ ...value, [module]: level })}
                >
                  <SelectTrigger id={id} size="sm" className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {items.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
})
