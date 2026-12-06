import type { InviteLinkProblem } from '@/enums/admin'

/** A freshly made invite link. The token only exists here and in the email; the database keeps its hash. */
export type IssuedInvite = { token: string; expiresAt: Date }

export type PendingInvite = { userId: string; name: string; email: string }

/** Either the invite the token belongs to, or why it can't be used. */
export type InviteCheck = { invite: PendingInvite; problem?: never } | { problem: InviteLinkProblem; invite?: never }
