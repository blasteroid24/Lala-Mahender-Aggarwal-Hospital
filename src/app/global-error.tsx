'use client'

import { GLOBAL_ERROR_COPY } from '@/constants/errors'
import type { ErrorPageProps } from '@/types/errors'
import './globals.css'

/** Last resort when a root layout itself fails — it replaces the whole document, so it brings its own html/body. */
export default function GlobalError({ retry }: ErrorPageProps) {
  return (
    <html lang="en">
      <body className="flex min-h-svh items-center justify-center bg-navy-50 p-6 font-sans text-navy-900">
        <main className="max-w-md text-center">
          <h1 className="text-2xl font-bold">{GLOBAL_ERROR_COPY.title}</h1>
          <p className="mt-3 text-navy-900/75">{GLOBAL_ERROR_COPY.description}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-6 rounded-full bg-navy-700 px-5 py-2.5 font-semibold text-white hover:bg-navy-800"
          >
            {GLOBAL_ERROR_COPY.retry}
          </button>
        </main>
      </body>
    </html>
  )
}
