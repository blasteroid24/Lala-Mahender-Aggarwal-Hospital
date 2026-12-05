import { describe, expect, it } from 'vitest'
import { AdminUserStatus } from '@/enums/admin'
import { adminUserStatus } from './admin-users'

const now = new Date('2026-12-05T10:00:00Z')
const later = new Date('2026-12-06T10:00:00Z')
const earlier = new Date('2026-12-04T10:00:00Z')

describe('adminUserStatus', () => {
  it('reports deactivated users as deactivated, even with a password or a live invite', () => {
    expect(adminUserStatus({ deactivatedAt: earlier, hasPassword: true, inviteExpiresAt: later }, now)).toBe(
      AdminUserStatus.Deactivated,
    )
  })

  it('reports users with a password as active', () => {
    expect(adminUserStatus({ deactivatedAt: null, hasPassword: true, inviteExpiresAt: null }, now)).toBe(
      AdminUserStatus.Active,
    )
  })

  it('separates a live invite from an expired or cancelled one', () => {
    expect(adminUserStatus({ deactivatedAt: null, hasPassword: false, inviteExpiresAt: later }, now)).toBe(
      AdminUserStatus.Invited,
    )
    expect(adminUserStatus({ deactivatedAt: null, hasPassword: false, inviteExpiresAt: earlier }, now)).toBe(
      AdminUserStatus.InviteExpired,
    )
    expect(adminUserStatus({ deactivatedAt: null, hasPassword: false, inviteExpiresAt: null }, now)).toBe(
      AdminUserStatus.InviteExpired,
    )
  })
})
