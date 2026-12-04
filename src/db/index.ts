import 'server-only'
import { drizzle } from 'drizzle-orm/node-postgres'
import { env } from '@/env'
import * as schema from './schema'

const createDb = () => drizzle(env.DATABASE_URL, { schema, casing: 'snake_case' })

export type Database = ReturnType<typeof createDb>

// Dev reloads re-run this module; reuse the pool instead of opening a new one each time
const globalForDb = globalThis as typeof globalThis & { lmahDb?: Database }

/** One pool per server instance; works against local Postgres and Neon (D-005). */
export const db = globalForDb.lmahDb ?? createDb()
if (process.env.NODE_ENV !== 'production') globalForDb.lmahDb = db
