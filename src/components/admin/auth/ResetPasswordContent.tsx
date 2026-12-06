import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AUTH_ERROR_MESSAGES, AUTH_SCREENS } from '@/constants/admin/auth'
import { AdminRoute, AdminSearchParam } from '@/enums/admin'
import { firstParam } from '@/lib/admin-format'
import type { SearchParamsProps } from '@/types/admin/auth'
import { AuthProblem } from './AuthProblem'
import { ResetPasswordForm } from './ResetPasswordForm'

export async function ResetPasswordContent({ searchParams }: SearchParamsProps) {
  const token = firstParam((await searchParams)[AdminSearchParam.Token])
  if (!token) {
    return (
      <AuthProblem
        title={AUTH_SCREENS[AdminRoute.ResetPassword].title}
        description={AUTH_ERROR_MESSAGES.resetLinkInvalid}
        action={
          <Button nativeButton={false} render={<Link href={AdminRoute.ForgotPassword} />}>
            {AUTH_SCREENS[AdminRoute.ForgotPassword].submit}
          </Button>
        }
      />
    )
  }
  return <ResetPasswordForm token={token} />
}
