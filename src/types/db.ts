import type { Database } from '@/db'

export type Transaction = Parameters<Parameters<Database['transaction']>[0]>[0]

/** The pool or an open transaction — helpers that write take this so callers can group writes atomically. */
export type DbExecutor = Database | Transaction
