import type { ReactNode } from 'react'

/** Shared by every email: the hospital's short name and the site origin (for the logo and links). */
export type EmailBrand = { hospitalName: string; baseUrl: string }

export type EmailLayoutProps = EmailBrand & { preview: string; heading: string; children: ReactNode }

export type EmailButtonProps = { href: string; children: ReactNode }

export type InviteEmailProps = EmailBrand & {
  url: string
  /** Formatted expiry date-time. */
  expiresAt: string
  /** Null for the first super admin, who isn't invited by anyone. */
  inviterName: string | null
  roleLabel: string
}

export type PasswordResetEmailProps = EmailBrand & { url: string }

export type AccessChangedEmailProps = EmailBrand & {
  changedBy: string
  roleLabel: string
  /** Labels of the sections they can edit; null = everything (super admin). */
  editableSections: string[] | null
}

export type DeactivatedEmailProps = EmailBrand & { changedBy: string }
