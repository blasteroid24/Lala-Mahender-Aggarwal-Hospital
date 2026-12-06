/** The digest Next adds to server errors (it matches the server log line), if there is one. */
export function errorDigest(error: unknown): string | null {
  if (error instanceof Error && 'digest' in error && typeof error.digest === 'string') return error.digest
  return null
}
