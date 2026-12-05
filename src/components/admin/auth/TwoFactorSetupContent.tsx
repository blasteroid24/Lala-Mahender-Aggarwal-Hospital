import { redirect } from 'next/navigation'
import { twoFactorIssuer } from '@/constants/admin/auth'
import { AdminRoute } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { requireSignedIn } from '@/server/auth/session'
import { getSetting } from '@/server/content/settings'
import { TwoFactorSetup } from './TwoFactorSetup'

/** Reachable before 2FA is on (super admins are sent here by requireAdmin). */
export async function TwoFactorSetupContent() {
  const [admin, branding] = await Promise.all([requireSignedIn(), getSetting(SettingKey.Branding)])
  if (admin.twoFactorEnabled) redirect(AdminRoute.Overview)
  return <TwoFactorSetup issuer={twoFactorIssuer(branding.shortName)} />
}
