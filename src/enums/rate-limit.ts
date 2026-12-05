/** What a server-action rate limit counts (Better Auth limits its own endpoints separately). */
export enum RateLimitScope {
  /** Setting a password from an invite link — per IP address. */
  AcceptInvite = 'accept-invite',
  /** "Send me a set-up link" on the login page — per IP address. */
  ClaimSuperAdmin = 'claim-super-admin',
  /** Presigned upload URLs and finalising uploads — per signed-in user. */
  Upload = 'upload',
  /** Saving or discarding website drafts — per signed-in user. */
  ContentDraft = 'content-draft',
  /** Publishing drafts — per signed-in user. */
  Publish = 'publish',
}
