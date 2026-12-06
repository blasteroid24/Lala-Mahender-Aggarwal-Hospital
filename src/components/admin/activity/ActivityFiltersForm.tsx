'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FormField } from '@/components/admin/FormField'
import { ACTIVITY_COPY, ACTIVITY_FILTER_IDS, ACTIVITY_SCOPE_LABELS, ALL_FILTER_VALUE } from '@/constants/admin/activity'
import { AdminRoute } from '@/enums/admin'
import { activityHref } from '@/lib/activity'
import type { ActivityFiltersFormProps } from '@/types/admin/activity'
import type { ActivityScope } from '@/types/admin/permissions'

const SCOPE_ITEMS = [
  { value: ALL_FILTER_VALUE, label: ACTIVITY_COPY.filters.allScopes },
  ...Object.entries(ACTIVITY_SCOPE_LABELS).map(([value, label]) => ({ value, label })),
]

/** Person, section and date range. Applying goes to page 1 of the filtered log. */
export function ActivityFiltersForm({ filters, users }: ActivityFiltersFormProps) {
  const router = useRouter()
  const [userId, setUserId] = useState(filters.userId ?? ALL_FILTER_VALUE)
  const [scope, setScope] = useState<string>(filters.scope ?? ALL_FILTER_VALUE)
  const [from, setFrom] = useState(filters.from ?? '')
  const [to, setTo] = useState(filters.to ?? '')
  // Stable for the Select, which looks labels up in it
  const userItems = useMemo(
    () => [
      { value: ALL_FILTER_VALUE, label: ACTIVITY_COPY.filters.allUsers },
      ...users.map((user) => ({ value: user.id, label: user.name })),
    ],
    [users],
  )

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    router.push(
      activityHref({
        userId: userId === ALL_FILTER_VALUE ? null : userId,
        scope: scope === ALL_FILTER_VALUE ? null : (scope as ActivityScope),
        from: from || null,
        to: to || null,
        page: 1,
      }),
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto_auto]">
      <FormField label={ACTIVITY_COPY.filters.user} htmlFor={ACTIVITY_FILTER_IDS.user}>
        <Select items={userItems} value={userId} onValueChange={(value) => value && setUserId(value)}>
          <SelectTrigger id={ACTIVITY_FILTER_IDS.user} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {userItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>
      <FormField label={ACTIVITY_COPY.filters.scope} htmlFor={ACTIVITY_FILTER_IDS.scope}>
        <Select items={SCOPE_ITEMS} value={scope} onValueChange={(value) => value && setScope(value)}>
          <SelectTrigger id={ACTIVITY_FILTER_IDS.scope} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SCOPE_ITEMS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>
      <FormField label={ACTIVITY_COPY.filters.from} htmlFor={ACTIVITY_FILTER_IDS.from}>
        <Input
          id={ACTIVITY_FILTER_IDS.from}
          type="date"
          value={from}
          max={to || undefined}
          onChange={(e) => setFrom(e.target.value)}
        />
      </FormField>
      <FormField label={ACTIVITY_COPY.filters.to} htmlFor={ACTIVITY_FILTER_IDS.to}>
        <Input
          id={ACTIVITY_FILTER_IDS.to}
          type="date"
          value={to}
          min={from || undefined}
          onChange={(e) => setTo(e.target.value)}
        />
      </FormField>
      <div className="flex gap-2">
        <Button type="submit">{ACTIVITY_COPY.filters.apply}</Button>
        <Button type="button" variant="ghost" onClick={() => router.push(AdminRoute.ActivityLog)}>
          {ACTIVITY_COPY.filters.reset}
        </Button>
      </div>
    </form>
  )
}
