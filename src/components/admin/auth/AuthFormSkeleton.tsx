import { Skeleton } from '@/components/ui/skeleton'

/** Placeholder while an auth screen checks the session or link. */
export function AuthFormSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden>
      <Skeleton className="h-14 rounded-lg" />
      <Skeleton className="h-14 rounded-lg" />
      <Skeleton className="h-10 rounded-lg" />
    </div>
  )
}
