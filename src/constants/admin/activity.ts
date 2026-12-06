import { ActivityAction, ActivityArea, StatusTone } from '@/enums/admin'
import { MODULE_LABELS } from '@/constants/admin/users'
import type { ActivityScope } from '@/types/admin/permissions'

export const ACTIVITY_ACTION_META: Record<ActivityAction, { label: string; tone: StatusTone }> = {
  [ActivityAction.Created]: { label: 'Added', tone: StatusTone.Success },
  [ActivityAction.Updated]: { label: 'Edited', tone: StatusTone.Info },
  [ActivityAction.Deleted]: { label: 'Deleted', tone: StatusTone.Danger },
  [ActivityAction.Reordered]: { label: 'Reordered', tone: StatusTone.Neutral },
  [ActivityAction.Restored]: { label: 'Restored', tone: StatusTone.Warning },
  [ActivityAction.Uploaded]: { label: 'Uploaded', tone: StatusTone.Info },
  [ActivityAction.Invited]: { label: 'Invited', tone: StatusTone.Info },
  [ActivityAction.InviteResent]: { label: 'Invite resent', tone: StatusTone.Neutral },
  [ActivityAction.InviteRevoked]: { label: 'Invite cancelled', tone: StatusTone.Warning },
  [ActivityAction.InviteAccepted]: { label: 'Joined', tone: StatusTone.Success },
  [ActivityAction.PermissionsChanged]: { label: 'Access changed', tone: StatusTone.Info },
  [ActivityAction.Deactivated]: { label: 'Deactivated', tone: StatusTone.Danger },
  [ActivityAction.Reactivated]: { label: 'Reactivated', tone: StatusTone.Success },
  [ActivityAction.PasswordReset]: { label: 'Password reset', tone: StatusTone.Neutral },
  [ActivityAction.PasswordChanged]: { label: 'Password changed', tone: StatusTone.Neutral },
  [ActivityAction.TwoFactorEnabled]: { label: '2FA on', tone: StatusTone.Success },
  [ActivityAction.TwoFactorDisabled]: { label: '2FA off', tone: StatusTone.Warning },
}

export const ACTIVITY_SCOPE_LABELS: Record<ActivityScope, string> = {
  ...MODULE_LABELS,
  [ActivityArea.Users]: 'Users',
  [ActivityArea.Account]: 'Own account',
}

/** One-line summaries written to the activity log. */
export const ACTIVITY_SUMMARIES = {
  invited: (name: string, role: string) => `Invited ${name} as ${role}`,
  inviteResent: (name: string) => `Sent ${name} a new invite link`,
  inviteRevoked: (name: string) => `Cancelled ${name}’s invite`,
  inviteAccepted: 'Accepted the invite and set a password',
  superAdminClaimed: 'Set up the first super admin account',
  superAdminCreated: (name: string) => `Created super admin ${name} from the command line`,
  permissionsChanged: (name: string, role: string) => `Changed ${name}’s access (${role})`,
  deactivated: (name: string) => `Deactivated ${name}`,
  reactivated: (name: string) => `Reactivated ${name}`,
  passwordReset: 'Reset their password from an emailed link',
  passwordChanged: 'Changed their password',
  twoFactorEnabled: 'Turned on two-step sign-in',
  twoFactorDisabled: 'Turned off two-step sign-in',
  contentAdded: (kind: string, name: string) => `Added ${kind} “${name}”`,
  contentEdited: (kind: string, name: string) => `Edited ${kind} “${name}”`,
  contentDeleted: (kind: string, name: string) => `Deleted ${kind} “${name}”`,
  contentShown: (kind: string, name: string) => `Showed ${kind} “${name}” on the site`,
  contentHidden: (kind: string, name: string) => `Hid ${kind} “${name}” from the site`,
  contentReordered: (kinds: string) => `Reordered ${kinds}`,
  contentRestored: (kind: string, name: string) => `Restored an earlier version of ${kind} “${name}”`,
  settingEdited: (label: string) => `Edited ${label}`,
  settingRestored: (label: string) => `Restored an earlier version of ${label}`,
  mediaUploaded: (name: string) => `Uploaded image “${name}”`,
  mediaReplaced: (name: string) => `Replaced the file of image “${name}”`,
  mediaEdited: (name: string) => `Edited the alt text of image “${name}”`,
  mediaDeleted: (name: string) => `Deleted image “${name}”`,
  mediaRestored: (name: string) => `Restored deleted image “${name}”`,
} as const

/** Entries per page on /admin/activity, and how many the home screen shows. */
export const ACTIVITY_PAGE_SIZE = 25
export const RECENT_ACTIVITY_COUNT = 5

export const ACTIVITY_COPY = {
  filters: {
    user: 'Person',
    allUsers: 'Everyone',
    scope: 'Section',
    allScopes: 'All sections',
    from: 'From',
    to: 'To',
    apply: 'Apply',
    reset: 'Clear filters',
  },
  columns: { when: 'When', who: 'Who', section: 'Section', change: 'Change' },
  empty: {
    title: 'Nothing here yet',
    description: 'Changes made in the admin panel appear here.',
  },
  noMatches: {
    title: 'No changes match these filters',
    description: 'Try a wider date range or another person or section.',
  },
  previous: 'Newer',
  next: 'Older',
  pageOf: (page: number) => `Page ${page}`,
} as const

/** Select value meaning "no filter" (Base UI selects need a non-empty value). */
export const ALL_FILTER_VALUE = 'all'

export const ACTIVITY_FILTER_IDS = {
  user: 'activity-user',
  scope: 'activity-scope',
  from: 'activity-from',
  to: 'activity-to',
} as const
