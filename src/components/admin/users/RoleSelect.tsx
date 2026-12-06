'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ROLE_LABELS } from '@/constants/admin/users'
import { RolePreset } from '@/enums/admin'
import type { RoleSelectProps } from '@/types/admin/users'

const ROLE_ITEMS = Object.values(RolePreset).map((role) => ({ value: role, label: ROLE_LABELS[role] }))

export function RoleSelect({ id, value, onChange }: RoleSelectProps) {
  return (
    <Select items={ROLE_ITEMS} value={value} onValueChange={(role) => role && onChange(role)}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ROLE_ITEMS.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
