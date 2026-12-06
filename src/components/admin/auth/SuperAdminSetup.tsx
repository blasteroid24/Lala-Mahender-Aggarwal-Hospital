'use client'

import { useState, useTransition } from 'react'
import { MailPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FormMessage } from '@/components/admin/FormMessage'
import { SUPER_ADMIN_SETUP_COPY } from '@/constants/admin/auth'
import { StatusTone } from '@/enums/admin'
import { claimSuperAdmin } from '@/server/actions/auth'
import type { SuperAdminSetupProps } from '@/types/admin/auth'

/** Shown on the sign-in page until a super admin has set a password (D-015). */
export function SuperAdminSetup({ email }: SuperAdminSetupProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  if (!email) return <FormMessage tone={StatusTone.Info}>{SUPER_ADMIN_SETUP_COPY.cliOnly}</FormMessage>

  function onClick() {
    setError(null)
    startTransition(async () => {
      // Redirects on success
      const result = await claimSuperAdmin()
      setError(result.message)
    })
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-glass-2 p-4 ring-1 ring-glass-border">
      <p className="font-semibold">{SUPER_ADMIN_SETUP_COPY.title}</p>
      <p className="text-sm text-muted-foreground">{SUPER_ADMIN_SETUP_COPY.description(email)}</p>
      {error && <FormMessage tone={StatusTone.Danger}>{error}</FormMessage>}
      <Button variant="outline" onClick={onClick} disabled={isPending} aria-busy={isPending}>
        <MailPlus aria-hidden /> {SUPER_ADMIN_SETUP_COPY.submit}
      </Button>
    </div>
  )
}
