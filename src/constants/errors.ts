/** Friendly error pages (stage 6). The reference is the digest that also appears in the server log. */
export const SITE_ERROR_COPY = {
  eyebrow: 'Something went wrong',
  title: 'This page didn’t load properly',
  description:
    'Please try again in a moment. If you need help now, call the hospital — our front desk and emergency lines are open.',
  retry: 'Try again',
  home: 'Back to home',
  reference: (digest: string) => `Reference: ${digest}`,
} as const

export const GLOBAL_ERROR_COPY = {
  title: 'Something went wrong',
  description: 'The page couldn’t be shown. Please reload, or try again in a few minutes.',
  retry: 'Reload',
} as const

/** Prefix of the one-line JSON server error logs (instrumentation.ts), easy to filter in Vercel's log view. */
export const SERVER_ERROR_LOG_TAG = 'server-error'
