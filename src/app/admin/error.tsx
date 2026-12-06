'use client'

import { AdminErrorState } from '@/components/admin/AdminErrorState'
import type { ErrorPageProps } from '@/types/errors'

/** A sign-in screen (or the panel shell itself) failed: full screen, on the admin background. */
export default function AdminError(props: ErrorPageProps) {
  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <AdminErrorState {...props} />
      </div>
    </main>
  )
}
