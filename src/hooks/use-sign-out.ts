'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { AdminRoute, AdminSearchParam, LoginNotice } from '@/enums/admin'
import { authClient } from '@/lib/auth-client'

/** Ends the session on the server, then shows the sign-in page. */
export function useSignOut() {
  const router = useRouter()
  return useCallback(async () => {
    await authClient.signOut()
    router.replace(`${AdminRoute.Login}?${AdminSearchParam.Notice}=${LoginNotice.SignedOut}`)
    router.refresh()
  }, [router])
}
