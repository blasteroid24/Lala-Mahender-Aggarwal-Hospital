import { Suspense } from 'react'
import { AdminIntro } from '@/components/admin/shell/AdminIntro'
import { AdminShell } from '@/components/admin/shell/AdminShell'
import { AdminShellFallback } from '@/components/admin/shell/AdminShellFallback'
import type { AdminLayoutProps } from '@/types/admin/shell'

/** Signed-in screens. The shell reads cookies (sidebar state now, the session in stage 4), so it streams in
 *  behind a static placeholder. The sign-in intro starts outside the boundary so it marks the page before the
 *  shell paints. */
export default function PanelLayout({ children }: AdminLayoutProps) {
  return (
    <>
      <AdminIntro />
      <Suspense fallback={<AdminShellFallback />}>
        <AdminShell>{children}</AdminShell>
      </Suspense>
    </>
  )
}
