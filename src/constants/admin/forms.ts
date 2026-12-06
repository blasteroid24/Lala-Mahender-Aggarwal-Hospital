/** Element ids of admin form fields (labels point at them with htmlFor). */
export const INVITE_FORM_IDS = {
  form: 'invite-user-form',
  name: 'invite-name',
  email: 'invite-email',
  role: 'invite-role',
} as const

export const ACCESS_FORM_IDS = {
  form: 'user-access-form',
  role: 'access-role',
} as const

/** One set per form: Next keeps the previous screen mounted (hidden) after a navigation, so shared ids would
 *  make a label point at the hidden form's input. */
export const AUTH_FORM_IDS = {
  login: { email: 'login-email', password: 'login-password' },
  forgot: { email: 'forgot-email' },
  reset: { password: 'reset-password', confirmPassword: 'reset-confirm-password' },
  invite: { name: 'invite-accept-name', password: 'invite-accept-password', confirmPassword: 'invite-accept-confirm' },
  twoFactor: { code: 'two-factor-code' },
  setup: { currentPassword: 'setup-current-password', code: 'setup-code' },
} as const

/** Ids for the permission grid's per-module selects: `${prefix}-${module}`. */
export const PERMISSION_GRID_IDS = { invite: 'invite-permission', access: 'access-permission' } as const

export const PROFILE_FORM_IDS = {
  currentPassword: 'profile-current-password',
  password: 'profile-new-password',
  confirmPassword: 'profile-confirm-password',
  twoFactorPassword: 'profile-2fa-password',
} as const
