import 'server-only'
import { randomUUID } from 'node:crypto'
import { sql } from 'drizzle-orm'
import { headers } from 'next/headers'
import { ACTION_RATE_LIMIT_KEY_PREFIX, ACTION_RATE_LIMITS, MS_PER_SECOND } from '@/constants/auth'
import { db } from '@/db'
import { rateLimit } from '@/db/schema'
import type { RateLimitScope } from '@/enums/rate-limit'

/** Proxies (Vercel) put the client first in x-forwarded-for; locally there's none, so everyone shares one bucket. */
const FORWARDED_FOR = 'x-forwarded-for'
const REAL_IP = 'x-real-ip'
const UNKNOWN_CLIENT = 'unknown'

/** The caller's IP address, for limits on actions used before signing in. */
export async function clientIp() {
  const list = await headers()
  return list.get(FORWARDED_FOR)?.split(',')[0]?.trim() || list.get(REAL_IP) || UNKNOWN_CLIENT
}

/**
 * Counts one attempt for `scope` + `subject` (an IP or user id) and says whether it's within the limit. A fixed
 * window in the same table as Better Auth's limiter (its rows have other keys), done in one atomic upsert so parallel
 * requests can't slip past. Server-side state, so it holds across serverless instances.
 */
export async function withinRateLimit(scope: RateLimitScope, subject: string): Promise<boolean> {
  const { window, max } = ACTION_RATE_LIMITS[scope]
  const now = Date.now()
  const windowStart = now - window * MS_PER_SECOND
  const key = `${ACTION_RATE_LIMIT_KEY_PREFIX}:${scope}:${subject}`
  const expired = sql`${rateLimit.lastRequest} < ${windowStart}`
  const [row] = await db
    .insert(rateLimit)
    .values({ id: randomUUID(), key, count: 1, lastRequest: now })
    .onConflictDoUpdate({
      target: rateLimit.key,
      // lastRequest holds the window's start: it only moves when a new window begins
      set: {
        count: sql`case when ${expired} then 1 else ${rateLimit.count} + 1 end`,
        lastRequest: sql`case when ${expired} then ${now} else ${rateLimit.lastRequest} end`,
      },
    })
    .returning({ count: rateLimit.count })
  return (row?.count ?? 0) <= max
}
