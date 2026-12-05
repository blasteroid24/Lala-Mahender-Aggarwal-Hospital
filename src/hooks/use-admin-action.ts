'use client'

import { useTransition } from 'react'
import { toast } from 'sonner'
import { ACTION_MESSAGES } from '@/constants/admin/auth'
import { ActionStatus } from '@/enums/admin'
import type { ActionResult } from '@/types/admin/actions'

/** Runs a server action, shows its message as a toast and reports whether it worked. */
export function useAdminAction() {
  const [isPending, startTransition] = useTransition()

  function run<TInput>(action: (input: TInput) => Promise<ActionResult>, input: TInput, onSuccess?: () => void) {
    startTransition(async () => {
      try {
        const result = await action(input)
        if (result.status === ActionStatus.Success) {
          toast.success(result.message)
          onSuccess?.()
        } else {
          toast.error(result.message)
        }
      } catch {
        // A refused action (401/403) or a network error
        toast.error(ACTION_MESSAGES.failed)
      }
    })
  }

  return { run, isPending }
}
