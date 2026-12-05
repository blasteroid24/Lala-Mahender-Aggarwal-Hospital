'use client'

import Link from 'next/link'
import { TriangleAlert } from 'lucide-react'
import { EmptyState } from '@/components/admin/EmptyState'
import { Button } from '@/components/ui/button'
import { ADMIN_ERROR } from '@/constants/admin/shell'
import { AdminRoute } from '@/enums/admin'
import { errorDigest } from '@/lib/error-digest'
import type { ErrorPageProps } from '@/types/errors'

/** What an admin screen shows when it fails: plain words, Try again, Back to Home and a support reference. */
export function AdminErrorState({ error, retry }: ErrorPageProps) {
  const digest = errorDigest(error)
  return (
    <div className="glass rounded-2xl p-2">
      <EmptyState
        icon={TriangleAlert}
        title={ADMIN_ERROR.title}
        description={ADMIN_ERROR.description}
        action={
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center gap-2">
              <Button onClick={retry}>{ADMIN_ERROR.retry}</Button>
              <Button variant="outline" nativeButton={false} render={<Link href={AdminRoute.Overview} />}>
                {ADMIN_ERROR.back}
              </Button>
            </div>
            {digest && <p className="text-xs text-muted-foreground">{ADMIN_ERROR.reference(digest)}</p>}
          </div>
        }
      />
    </div>
  )
}
