/** Load env files the same way `next dev` does. Import this first in every script. */
import nextEnv from '@next/env'

nextEnv.loadEnvConfig(process.cwd(), true, { info: () => {}, error: console.error })
