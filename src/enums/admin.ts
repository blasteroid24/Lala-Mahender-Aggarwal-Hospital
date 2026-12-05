/** Admin panel routes. Website-page section editors live under `/admin/pages/<page>/<section>` (see
 *  `websiteSectionHref` in constants/admin/website.ts). */
export enum AdminRoute {
  Overview = '/admin',
  HomePage = '/admin/pages/home',
  AboutPage = '/admin/pages/about',
  SpecialitiesPage = '/admin/pages/specialities',
  ContactPage = '/admin/pages/contact',
  Media = '/admin/media',
  HospitalDetails = '/admin/hospital-details',
  Users = '/admin/users',
  ActivityLog = '/admin/activity',
  Profile = '/admin/profile',
  UiKit = '/admin/ui-kit',
  Login = '/admin/login',
  AcceptInvite = '/admin/accept-invite',
  ForgotPassword = '/admin/forgot-password',
  ResetPassword = '/admin/reset-password',
  /** Second step of sign-in for users with 2FA on. */
  TwoFactor = '/admin/two-factor',
  /** Enrol an authenticator app — forced for super admins (D-032). */
  TwoFactorSetup = '/admin/two-factor/setup',
}

/** One per admin area — permissions are granted per module. User management is super-admin only (D-034). */
export enum AdminModule {
  Overview = 'overview',
  Branding = 'branding',
  Contact = 'contact',
  HeroSlider = 'hero_slider',
  HomeSections = 'home_sections',
  Specialities = 'specialities',
  Testimonials = 'testimonials',
  Faqs = 'faqs',
  AboutPage = 'about_page',
  Media = 'media',
  ActivityLog = 'activity_log',
}

export enum AdminNavGroup {
  Main = 'main',
  Developer = 'developer',
}

/** Sidebar items that open to show their children. */
export enum AdminNavParent {
  Website = 'website',
  People = 'people',
}

export enum RolePreset {
  SuperAdmin = 'super_admin',
  Admin = 'admin',
  Editor = 'editor',
  Viewer = 'viewer',
}

export enum AdminUserStatus {
  Active = 'active',
  /** Has a usable invite link but hasn't set a password yet. */
  Invited = 'invited',
  /** Never set a password and the link expired or was cancelled — resend to try again. */
  InviteExpired = 'invite_expired',
  Deactivated = 'deactivated',
}

/** How much of a module a user can see or change (D-013). Ordered: none < view < edit. */
export enum AccessLevel {
  None = 'none',
  View = 'view',
  Edit = 'edit',
}

export enum ActivityAction {
  Created = 'created',
  Updated = 'updated',
  Deleted = 'deleted',
  Reordered = 'reordered',
  /** An earlier version was brought back from the history drawer. */
  Restored = 'restored',
  Uploaded = 'uploaded',
  Invited = 'invited',
  InviteResent = 'invite_resent',
  InviteRevoked = 'invite_revoked',
  InviteAccepted = 'invite_accepted',
  PermissionsChanged = 'permissions_changed',
  Deactivated = 'deactivated',
  Reactivated = 'reactivated',
  PasswordReset = 'password_reset',
  PasswordChanged = 'password_changed',
  TwoFactorEnabled = 'two_factor_enabled',
  TwoFactorDisabled = 'two_factor_disabled',
}

/** Where an activity-log entry happened: a content module, or one of the areas that aren't permission modules. */
export enum ActivityArea {
  Users = 'users',
  Account = 'account',
}

/** Outcome of an admin server action, returned to the form that called it. */
export enum ActionStatus {
  Success = 'success',
  Invalid = 'invalid',
  Error = 'error',
}

/** Why an invite link can't be used — each gets its own message on the accept page. */
export enum InviteLinkProblem {
  Missing = 'missing',
  Invalid = 'invalid',
  Expired = 'expired',
  Used = 'used',
  Revoked = 'revoked',
}

/** Which kind of code the 2FA sign-in step is checking. */
export enum TwoFactorCodeKind {
  Authenticator = 'authenticator',
  Backup = 'backup',
}

/** Query-string keys used by admin screens (auth links, activity-log filters). */
export enum AdminSearchParam {
  Token = 'token',
  Notice = 'notice',
  Module = 'module',
  User = 'user',
  Action = 'action',
  From = 'from',
  To = 'to',
  Page = 'page',
}

/** One-off messages shown on the sign-in page after a redirect. */
export enum LoginNotice {
  PasswordReset = 'password-reset',
  SignedOut = 'signed-out',
  SetupSent = 'setup-sent',
}

export enum ThemeMode {
  Light = 'light',
  Dark = 'dark',
}

/** Colour of a status pill / badge. */
export enum StatusTone {
  Success = 'success',
  Warning = 'warning',
  Danger = 'danger',
  Info = 'info',
  Neutral = 'neutral',
}

/** Column ids of the users table that have their own filter. */
export enum UserColumn {
  Name = 'name',
  Role = 'role',
  Status = 'status',
  LastActive = 'lastActive',
  Actions = 'actions',
}
