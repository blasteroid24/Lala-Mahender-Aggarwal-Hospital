import { LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AUTH_COPY } from '@/constants/admin/auth'
import type { SubmitButtonProps } from '@/types/admin/auth'

export function SubmitButton({ isPending, children }: SubmitButtonProps) {
  return (
    <Button type="submit" size="lg" className="w-full" disabled={isPending} aria-busy={isPending}>
      {isPending && <LoaderCircle className="animate-spin" aria-hidden />}
      {isPending ? AUTH_COPY.working : children}
    </Button>
  )
}
