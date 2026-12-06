import { AdminModule, AdminUserStatus, RolePreset, StatusTone } from '@/enums/admin'

export const ROLE_LABELS: Record<RolePreset, string> = {
  [RolePreset.SuperAdmin]: 'Super admin',
  [RolePreset.Admin]: 'Admin',
  [RolePreset.Editor]: 'Editor',
  [RolePreset.Viewer]: 'Viewer',
}

export const USER_STATUS_META: Record<AdminUserStatus, { label: string; tone: StatusTone }> = {
  [AdminUserStatus.Active]: { label: 'Active', tone: StatusTone.Success },
  [AdminUserStatus.Invited]: { label: 'Invited', tone: StatusTone.Warning },
  [AdminUserStatus.InviteExpired]: { label: 'Invite expired', tone: StatusTone.Danger },
  [AdminUserStatus.Deactivated]: { label: 'Deactivated', tone: StatusTone.Neutral },
}

export const MODULE_LABELS: Record<AdminModule, string> = {
  [AdminModule.Overview]: 'Overview',
  [AdminModule.Branding]: 'Branding',
  [AdminModule.Contact]: 'Contact & hours',
  [AdminModule.HeroSlider]: 'Hero slider',
  [AdminModule.HomeSections]: 'Home sections',
  [AdminModule.Specialities]: 'Specialities',
  [AdminModule.Testimonials]: 'Testimonials',
  [AdminModule.Faqs]: 'FAQs',
  [AdminModule.AboutPage]: 'About page',
  [AdminModule.Media]: 'Media library',
  [AdminModule.ActivityLog]: 'Activity log',
}

export const USERS_COPY = {
  searchPlaceholder: 'Search name or email…',
  allRoles: 'All roles',
  allStatuses: 'All statuses',
  inviteUser: 'Invite user',
  columns: { name: 'User', role: 'Role', status: 'Status', lastActive: 'Last active' },
  neverSignedIn: 'Not yet',
  canEdit: 'Can edit',
  editsEverything: 'Every section, plus user management',
  noModules: 'Nothing — view only',
  you: 'You',
  actions: {
    editPermissions: 'Edit access',
    resendInvite: 'Resend invite',
    revokeInvite: 'Cancel invite',
    deactivate: 'Deactivate',
    reactivate: 'Reactivate',
  },
  deactivate: {
    title: (name: string) => `Deactivate ${name}?`,
    description: 'They will be signed out straight away and can’t sign in again until you reactivate them.',
    confirm: 'Deactivate',
  },
  revoke: {
    title: (name: string) => `Cancel ${name}’s invite?`,
    description: 'The link in their email stops working. You can send a new one later.',
    confirm: 'Cancel invite',
  },
  invite: {
    title: 'Invite a user',
    description: 'They get an email with a link to set their password. The link works once, for 48 hours.',
    name: 'Full name',
    email: 'Email',
    emailHint: 'The invite is sent here — use their work address.',
    role: 'Role',
    roleHint: 'Sets their starting permissions. Change any section below.',
    submit: 'Send invite',
    cancel: 'Cancel',
  },
  access: {
    title: (name: string) => `Access for ${name}`,
    description: 'Changes apply on their next click — they don’t need to sign in again.',
    submit: 'Save access',
  },
  grid: {
    legend: 'Permissions per section',
    superAdmin: 'Super admins can change every section and manage users. Their access can’t be narrowed.',
    fixed: 'Everyone',
  },
  results: {
    inviteSent: (email: string) => `Invite sent to ${email}.`,
    inviteSavedEmailFailed: 'The invite was saved but the email couldn’t be sent. Use “Resend invite” to try again.',
    emailTaken: 'Someone with this email already has an account.',
    tooManyInvites: 'Too many invite emails for this person in the last hour. Try again later.',
    accessSaved: (name: string) => `Saved ${name}’s access.`,
    inviteResent: (email: string) => `A new invite link was sent to ${email}.`,
    inviteRevoked: (name: string) => `Cancelled ${name}’s invite.`,
    deactivated: (name: string) => `${name} was deactivated and signed out.`,
    reactivated: (name: string) => `${name} can sign in again.`,
    notFound: 'That user no longer exists.',
    notInvited: 'This person has already set a password.',
    notYourself: 'You can’t change your own role or deactivate yourself.',
    lastSuperAdmin: 'Keep at least one active super admin — add another before changing this one.',
  },
} as const
