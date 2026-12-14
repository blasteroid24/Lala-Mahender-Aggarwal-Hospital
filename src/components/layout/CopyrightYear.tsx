import { cacheLife } from 'next/cache'

/** The current year for the footer's copyright line. Cached so public pages stay prerendered; refreshed daily, so
 *  the year turns over on its own on 1 January. */
export async function CopyrightYear() {
  'use cache'
  cacheLife('days')
  return new Date().getFullYear()
}
