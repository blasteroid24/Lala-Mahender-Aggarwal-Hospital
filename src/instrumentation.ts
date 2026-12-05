import type { Instrumentation } from 'next'
import { SERVER_ERROR_LOG_TAG } from '@/constants/errors'

/**
 * Every uncaught server error (page render, server action, route handler) as one JSON line — Vercel keeps the
 * runtime logs, and the `digest` matches the "Reference" shown on the error page. Headers aren't logged: they carry
 * the session cookie.
 */
export const onRequestError: Instrumentation.onRequestError = (error, request, context) => {
  const details = error instanceof Error ? error : new Error(String(error))
  console.error(
    JSON.stringify({
      tag: SERVER_ERROR_LOG_TAG,
      digest: 'digest' in details ? details.digest : undefined,
      message: details.message,
      stack: details.stack,
      method: request.method,
      path: request.path,
      route: context.routePath,
      type: context.routeType,
    }),
  )
}
