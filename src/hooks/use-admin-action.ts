'use client'

import { useCallback, useTransition } from 'react'
import { toast } from 'sonner'
import { ACTION_MESSAGES } from '@/constants/admin/auth'
import { EDITOR_COPY } from '@/constants/admin/editor'
import { CONTENT_SAVED_EVENT } from '@/constants/admin/visual-editor'
import { ActionStatus } from '@/enums/admin'
import type { ActionResult } from '@/types/admin/actions'

/** Opens the public page in a new tab — the admin keeps its place. */
const viewOnSite = (href: string) => ({ label: EDITOR_COPY.viewOnSite, onClick: () => window.open(href, '_blank') })

/** Runs a server action, shows its message as a toast (with "View on site" after a content save) and reports
 *  whether it worked. */
export function useAdminAction() {
  const [isPending, startTransition] = useTransition()

  // Stable, so list rows and memoised children can take callbacks built on it
  const run = useCallback(
    <TInput, TResult extends ActionResult>(
      action: (input: TInput) => Promise<TResult>,
      input: TInput,
      onSuccess?: (result: TResult) => void,
      onFailure?: () => void,
    ) =>
      startTransition(async () => {
        try {
          const result = await action(input)
          if (result.status === ActionStatus.Success) {
            toast.success(result.message, result.viewHref ? { action: viewOnSite(result.viewHref) } : undefined)
            // Lets an open live preview reload with the change
            window.dispatchEvent(new Event(CONTENT_SAVED_EVENT))
            onSuccess?.(result)
          } else {
            toast.error(result.message)
            onFailure?.()
          }
        } catch {
          // A refused action (401/403) or a network error
          toast.error(ACTION_MESSAGES.failed)
          onFailure?.()
        }
      }),
    [],
  )

  return { run, isPending }
}
