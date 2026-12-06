import { BRAND_ASSETS } from '@/constants/brand'

/** Email clients ignore CSS variables and stylesheets, so emails use inline colours. Values mirror the navy/coral
 *  palette in src/app/brand-palette.css. */
export const EMAIL_COLORS = {
  background: '#f4f6fa',
  card: '#ffffff',
  text: '#1a2238',
  muted: '#4a5470',
  border: '#dde3ee',
  button: '#14306b',
  buttonText: '#ffffff',
} as const

/** PNG, because many email clients (Outlook) can't show WebP. */
export const EMAIL_LOGO_PATH = BRAND_ASSETS.appleTouchIcon
export const EMAIL_LOGO_SIZE_PX = 48
export const EMAIL_MAX_WIDTH_PX = 520
export const EMAIL_FONT_STACK = 'Arial, Helvetica, sans-serif'

export const EMAIL_COPY = {
  invite: {
    subject: (hospital: string) => `You're invited to the ${hospital} admin panel`,
    preview: 'Set your password to start editing the website.',
    heading: 'You’re invited',
    body: (inviter: string, hospital: string, role: string) =>
      `${inviter} has invited you to the ${hospital} website admin panel as ${role}.`,
    action: 'Set your password',
    expiry: (when: string) => `This link works once and expires on ${when}.`,
    ignore: 'If you weren’t expecting this, you can ignore this email.',
  },
  superAdmin: {
    subject: (hospital: string) => `Set up the ${hospital} admin panel`,
    preview: 'Create the first admin account for the website.',
    heading: 'Set up the admin panel',
    body: (hospital: string) =>
      `Someone asked to set up the ${hospital} website admin panel with this email address as the super admin.`,
  },
  passwordReset: {
    subject: (hospital: string) => `Reset your ${hospital} admin password`,
    preview: 'Choose a new password for the admin panel.',
    heading: 'Reset your password',
    body: 'We received a request to reset the password for your admin panel account.',
    action: 'Choose a new password',
    expiry: 'This link works once, for 1 hour. You’ll be signed out everywhere else once the password is changed.',
    ignore: 'If you didn’t ask for this, ignore this email — your password stays the same.',
  },
  accessChanged: {
    subject: (hospital: string) => `Your ${hospital} admin access changed`,
    preview: 'A super admin updated what you can do in the admin panel.',
    heading: 'Your access changed',
    body: (changedBy: string, role: string) =>
      `${changedBy} updated your admin panel access. Your role is now ${role}.`,
    canEdit: 'You can edit:',
    nothing: 'You can view the panel but not change anything.',
    everything: 'Every section, plus user management.',
    action: 'Open the admin panel',
  },
  deactivated: {
    subject: (hospital: string) => `Your ${hospital} admin account was deactivated`,
    preview: 'You can no longer sign in to the admin panel.',
    heading: 'Account deactivated',
    body: (changedBy: string) =>
      `${changedBy} deactivated your admin panel account, and you were signed out. Ask a super admin if this was a mistake.`,
  },
  footer: (hospital: string) => `${hospital} · website admin panel`,
} as const
