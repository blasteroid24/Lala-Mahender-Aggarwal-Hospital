import { redirect } from 'next/navigation'
import { LOGIN_NOTICES } from '@/constants/admin/auth'
import { env } from '@/env'
import { AdminRoute, AdminSearchParam, LoginNotice } from '@/enums/admin'
import { firstParam, maskEmail } from '@/lib/admin-format'
import { hasActiveSuperAdmin } from '@/server/admin/users'
import { getCurrentAdmin } from '@/server/auth/session'
import type { SearchParamsProps } from '@/types/admin/auth'
import { LoginForm } from './LoginForm'
import { SuperAdminSetup } from './SuperAdminSetup'

const isLoginNotice = (value: string | null): value is LoginNotice =>
  Object.values(LoginNotice).includes(value as LoginNotice)

/** Signed-in visitors skip the form; until a super admin exists the set-up option shows above it. */
export async function LoginContent({ searchParams }: SearchParamsProps) {
  const [params, admin, isSetUp] = await Promise.all([searchParams, getCurrentAdmin(), hasActiveSuperAdmin()])
  if (admin) redirect(AdminRoute.Overview)
  const notice = firstParam(params[AdminSearchParam.Notice])
  const superAdminEmail = env.SUPER_ADMIN_EMAIL ? maskEmail(env.SUPER_ADMIN_EMAIL) : null
  return (
    <>
      {!isSetUp && <SuperAdminSetup email={superAdminEmail} />}
      <LoginForm notice={isLoginNotice(notice) ? LOGIN_NOTICES[notice] : null} />
    </>
  )
}
