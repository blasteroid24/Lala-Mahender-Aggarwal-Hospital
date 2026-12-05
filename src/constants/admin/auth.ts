import { PASSWORD_MIN_LENGTH } from '@/constants/auth'
import { AdminRoute, InviteLinkProblem, LoginNotice } from '@/enums/admin'
import type { AuthScreenCopy } from '@/types/admin/auth'

export const AUTH_COPY = {
  email: 'Email',
  name: 'Your name',
  password: 'Password',
  newPassword: 'New password',
  confirmPassword: 'Confirm password',
  currentPassword: 'Current password',
  passwordHint: `At least ${PASSWORD_MIN_LENGTH} characters. A short sentence is easy to remember and hard to guess.`,
  forgotPassword: 'Forgot password?',
  backToSignIn: 'Back to sign in',
  backToWebsite: 'Back to the website',
  askAdmin: 'Ask a super admin to send you a new invite.',
  working: 'Please wait…',
} as const

export const AUTH_SCREENS: Record<
  | AdminRoute.Login
  | AdminRoute.AcceptInvite
  | AdminRoute.ForgotPassword
  | AdminRoute.ResetPassword
  | AdminRoute.TwoFactor
  | AdminRoute.TwoFactorSetup,
  AuthScreenCopy
> = {
  [AdminRoute.Login]: {
    title: 'Sign in',
    description: 'Use the email address your invite was sent to.',
    submit: 'Sign in',
  },
  [AdminRoute.AcceptInvite]: {
    title: 'Set your password',
    description: 'You’ve been invited to the admin panel. Choose a password to finish setting up your account.',
    submit: 'Create account',
  },
  [AdminRoute.ForgotPassword]: {
    title: 'Reset your password',
    description: 'Enter your email and we’ll send you a link to choose a new password. The link works for 1 hour.',
    submit: 'Send reset link',
  },
  [AdminRoute.ResetPassword]: {
    title: 'Choose a new password',
    description: 'You’ll be signed out everywhere else once it’s changed.',
    submit: 'Save password',
  },
  [AdminRoute.TwoFactor]: {
    title: 'Two-step sign-in',
    description: 'Open your authenticator app and enter the 6-digit code for this account.',
    submit: 'Verify',
  },
  [AdminRoute.TwoFactorSetup]: {
    title: 'Turn on two-step sign-in',
    description:
      'Sign in with a code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password …) as well as your password. Super admins must have this on.',
    submit: 'Turn on',
  },
}

/** Shown for any failed sign-in — never says whether the email exists (stage-4 plan, flow 3). */
export const AUTH_ERROR_MESSAGES = {
  signInFailed: 'That email and password don’t match an active account.',
  deactivated: 'This account has been deactivated.',
  tooManyAttempts: 'Too many attempts. Wait a few minutes and try again.',
  invalidCode: 'That code didn’t work. Check the time on your phone and try again.',
  twoFactorExpired: 'The sign-in took too long. Start again with your email and password.',
  resetLinkInvalid: 'This reset link has expired or was already used. Ask for a new one.',
  wrongPassword: 'That password is not correct.',
  generic: 'Something went wrong. Please try again.',
} as const

export const LOGIN_NOTICES: Record<LoginNotice, string> = {
  [LoginNotice.PasswordReset]: 'Your password was changed. Sign in with the new one.',
  [LoginNotice.SignedOut]: 'You’re signed out.',
  [LoginNotice.SetupSent]: 'Check the super admin inbox for the set-up link. It works once, for 48 hours.',
}

export const SUPER_ADMIN_SETUP_COPY = {
  title: 'No admin yet',
  description: (email: string) =>
    `The admin panel hasn’t been set up. Send a one-time set-up link to ${email}, the address chosen for the super admin.`,
  submit: 'Email the set-up link',
  cliOnly: 'The admin panel hasn’t been set up. Run `pnpm admin:create` on a computer with access to the database.',
} as const

export const FORGOT_PASSWORD_SENT = {
  title: 'Check your email',
  description: 'If that address belongs to an admin account, a reset link is on its way. It works for 1 hour.',
} as const

export const INVITE_PROBLEMS: Record<InviteLinkProblem, { title: string; description: string }> = {
  [InviteLinkProblem.Missing]: {
    title: 'Invite link is incomplete',
    description: 'Open the link from your invite email again — the whole link is needed.',
  },
  [InviteLinkProblem.Invalid]: {
    title: 'Invite link not recognised',
    description: 'This link doesn’t match an invite. Use the newest email — a resent invite replaces the old link.',
  },
  [InviteLinkProblem.Expired]: {
    title: 'Invite link has expired',
    description: 'Invite links work for 48 hours.',
  },
  [InviteLinkProblem.Used]: {
    title: 'Invite already used',
    description: 'Your account is set up — sign in with your email and password.',
  },
  [InviteLinkProblem.Revoked]: {
    title: 'Invite cancelled',
    description: 'This invite was cancelled or replaced by a newer one.',
  },
}

export const TWO_FACTOR_COPY = {
  code: 'Authenticator code',
  backupCode: 'Backup code',
  useBackup: 'Use a backup code instead',
  useApp: 'Use the authenticator app instead',
  backupHint: 'Each backup code works once.',
  setup: {
    passwordStep: 'Confirm your password to start.',
    continue: 'Continue',
    scanStep: 'Scan this QR code with your authenticator app, then enter the 6-digit code it shows.',
    manualKey: 'Can’t scan? Enter this key instead:',
    qrLabel: 'QR code for your authenticator app',
    backupTitle: 'Save your backup codes',
    backupDescription:
      'If you lose your phone, each of these codes lets you sign in once. Store them somewhere safe — they won’t be shown again.',
    copyCodes: 'Copy codes',
    copied: 'Backup codes copied',
    verify: 'Verify and turn on',
    done: 'Two-step sign-in is on',
    goToPanel: 'Continue to the admin panel',
  },
} as const

/** Shown when a server action is refused or fails. */
export const ACTION_MESSAGES = {
  forbidden: 'You don’t have permission to do that.',
  failed: 'That didn’t work. Please try again.',
  tooMany: 'Too many attempts. Please wait a few minutes and try again.',
} as const

/** Name shown next to the account in the authenticator app. */
export function twoFactorIssuer(shortName: string): string {
  return `${shortName} admin`
}

export const PROFILE_COPY = {
  account: { title: 'Account', name: 'Name', email: 'Email', role: 'Role' },
  password: {
    title: 'Password',
    description: 'Changing it signs you out on every other device.',
    submit: 'Change password',
    saved: 'Password changed. Other devices were signed out.',
  },
  twoFactor: {
    title: 'Two-step sign-in',
    statusOn: 'On',
    statusOff: 'Off',
    on: 'You’re asked for a code from your authenticator app when you sign in.',
    off: 'Anyone with your password can sign in.',
    required: 'Required for super admins, so it can’t be turned off.',
    turnOn: 'Turn on',
    turnOff: 'Turn off',
    turnedOff: 'Two-step sign-in is off.',
  },
} as const
