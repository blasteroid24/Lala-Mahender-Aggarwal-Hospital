/** Props Next passes to `error.tsx` / `global-error.tsx`. */
export type ErrorPageProps = {
  /** Server errors arrive as an `Error` with a `digest` matching the server log line; client errors as thrown. */
  error: unknown
  /** Fetches and renders the failed part of the page again. */
  retry: () => void
}
