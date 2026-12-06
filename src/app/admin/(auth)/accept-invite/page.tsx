import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AcceptInviteContent } from '@/components/admin/auth/AcceptInviteContent'
import { AuthCard } from '@/components/admin/auth/AuthCard'
import { AuthFormSkeleton } from '@/components/admin/auth/AuthFormSkeleton'
import { AUTH_SCREENS } from '@/constants/admin/auth'
import { AdminRoute } from '@/enums/admin'

const COPY = AUTH_SCREENS[AdminRoute.AcceptInvite]

export const metadata: Metadata = { title: COPY.title }

export default function AcceptInvitePage({ searchParams }: PageProps<'/admin/accept-invite'>) {
  return (
    <AuthCard title={COPY.title} description={COPY.description}>
      <Suspense fallback={<AuthFormSkeleton />}>
        <AcceptInviteContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  )
}
