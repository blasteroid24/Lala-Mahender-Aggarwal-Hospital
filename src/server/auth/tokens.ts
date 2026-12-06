import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { INVITE_TOKEN_BYTES } from '@/constants/auth'

/** A random URL-safe token for an emailed link. Only its hash is stored. */
export function createLinkToken(): string {
  return randomBytes(INVITE_TOKEN_BYTES).toString('base64url')
}

/** SHA-256 is enough here: tokens are long random values, not passwords, so there's nothing to brute-force. */
export function hashLinkToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}
