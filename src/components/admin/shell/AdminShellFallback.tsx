import { Skeleton } from '@/components/ui/skeleton'

/** Static placeholder streamed while the shell reads the session cookie — same footprint as the real shell. */
export function AdminShellFallback() {
  return (
    <div className="flex min-h-svh gap-2 p-2" aria-hidden>
      <div className="glass hidden w-64 shrink-0 rounded-2xl md:block" />
      <div className="flex flex-1 flex-col gap-4">
        <div className="glass flex h-16 items-center gap-3 rounded-2xl px-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="ml-auto size-9 rounded-full" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
        </div>
      </div>
    </div>
  )
}
