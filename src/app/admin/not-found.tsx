import type { Metadata } from 'next'
import Link from 'next/link'
import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/admin/EmptyState'
import { ADMIN_NOT_FOUND } from '@/constants/admin/shell'
import { AdminRoute } from '@/enums/admin'

export const metadata: Metadata = { title: ADMIN_NOT_FOUND.title }

/** For notFound() inside the admin panel. */
export default function AdminNotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <div className="glass w-full max-w-lg rounded-2xl p-2">
        <EmptyState
          icon={SearchX}
          title={ADMIN_NOT_FOUND.title}
          description={ADMIN_NOT_FOUND.description}
          action={
            <Button nativeButton={false} render={<Link href={AdminRoute.Overview} />}>
              {ADMIN_NOT_FOUND.back}
            </Button>
          }
        />
      </div>
    </main>
  )
}
