'use client'

import { AdminErrorState } from '@/components/admin/AdminErrorState'
import type { ErrorPageProps } from '@/types/errors'

/** A panel screen failed: shown inside the shell, so the sidebar still works. */
export default function PanelError(props: ErrorPageProps) {
  return <AdminErrorState {...props} />
}
