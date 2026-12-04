import { loadEnvConfig } from '@next/env'
import { defineConfig } from 'drizzle-kit'

// Same env files as `next dev` (.env.development.local first); a DATABASE_URL in the shell wins over all of them
loadEnvConfig(process.cwd(), true)

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) throw new Error('DATABASE_URL is not set — copy .env.example to .env.development.local')

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema/index.ts',
  out: './drizzle',
  casing: 'snake_case',
  dbCredentials: { url: databaseUrl },
  strict: true,
  verbose: true,
})
