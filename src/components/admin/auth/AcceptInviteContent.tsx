import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AUTH_COPY, INVITE_PROBLEMS } from '@/constants/admin/auth'
import { AdminRoute, AdminSearchParam, InviteLinkProblem } from '@/enums/admin'
import { firstParam } from '@/lib/admin-format'
import { checkInvite } from '@/server/admin/invites'
import type { SearchParamsProps } from '@/types/admin/auth'
import type { InviteCheck } from '@/types/admin/invites'
import { AcceptInviteForm } from './AcceptInviteForm'
import { AuthProblem } from './AuthProblem'

export async function AcceptInviteContent({ searchParams }: SearchParamsProps) {
  const token = firstParam((await searchParams)[AdminSearchParam.Token])
  const result: InviteCheck = token ? await checkInvite(token) : { problem: InviteLinkProblem.Missing }
  if (!token || result.problem) {
    const problem = result.problem ?? InviteLinkProblem.Missing
    const { title, description } = INVITE_PROBLEMS[problem]
    const canSignIn = problem === InviteLinkProblem.Used
    return (
      <AuthProblem
        title={title}
        description={canSignIn ? description : `${description} ${AUTH_COPY.askAdmin}`}
        action={
          <Button nativeButton={false} render={<Link href={AdminRoute.Login} />}>
            {AUTH_COPY.backToSignIn}
          </Button>
        }
      />
    )
  }
  return <AcceptInviteForm token={token} name={result.invite.name} email={result.invite.email} />
}
