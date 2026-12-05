'use client'

import { Copy } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { TWO_FACTOR_COPY } from '@/constants/admin/auth'
import type { BackupCodesProps } from '@/types/admin/auth'

/** One-time backup codes, shown once right after 2FA is set up. */
export function BackupCodes({ codes }: BackupCodesProps) {
  async function copyCodes() {
    await navigator.clipboard.writeText(codes.join('\n'))
    toast.success(TWO_FACTOR_COPY.setup.copied)
  }
  return (
    <section
      aria-labelledby="backup-codes-title"
      className="flex flex-col gap-3 rounded-xl bg-glass-2 p-4 ring-1 ring-glass-border"
    >
      <h2 id="backup-codes-title" className="font-semibold">
        {TWO_FACTOR_COPY.setup.backupTitle}
      </h2>
      <p className="text-sm text-muted-foreground">{TWO_FACTOR_COPY.setup.backupDescription}</p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-sm">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
      <Button type="button" variant="outline" size="sm" onClick={copyCodes} className="self-start">
        <Copy aria-hidden /> {TWO_FACTOR_COPY.setup.copyCodes}
      </Button>
    </section>
  )
}
