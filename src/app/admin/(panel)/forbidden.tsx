import type { Metadata } from 'next'
import Link from 'next/link'
import { ShieldX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/admin/EmptyState'
import { ADMIN_FORBIDDEN } from '@/constants/admin/shell'
import { AdminRoute } from '@/enums/admin'

export const metadata: Metadata = { title: ADMIN_FORBIDDEN.title }

/** Rendered inside the shell when forbidden() is called — the user is signed in but lacks permission. */
export default function AdminForbidden() {
  return (
    <div className="glass rounded-2xl p-2">
      <EmptyState
        icon={ShieldX}
        title={ADMIN_FORBIDDEN.title}
        description={ADMIN_FORBIDDEN.description}
        action={
          <Button nativeButton={false} render={<Link href={AdminRoute.Overview} />}>
            {ADMIN_FORBIDDEN.back}
          </Button>
        }
      />
    </div>
  )
}
