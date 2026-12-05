import { Suspense } from 'react'
import { AdminShell } from '@/components/admin/shell/AdminShell'
import { AdminShellFallback } from '@/components/admin/shell/AdminShellFallback'
import type { AdminLayoutProps } from '@/types/admin/shell'

/** Signed-in screens. The shell reads cookies (sidebar state now, the session in stage 4), so it streams in
 *  behind a static placeholder. */
export default function PanelLayout({ children }: AdminLayoutProps) {
  return (
    <Suspense fallback={<AdminShellFallback />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  )
}
