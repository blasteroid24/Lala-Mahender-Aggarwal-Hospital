import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AuthCard } from '@/components/admin/auth/AuthCard'
import { AuthFormSkeleton } from '@/components/admin/auth/AuthFormSkeleton'
import { ResetPasswordContent } from '@/components/admin/auth/ResetPasswordContent'
import { AUTH_SCREENS } from '@/constants/admin/auth'
import { AdminRoute } from '@/enums/admin'

const COPY = AUTH_SCREENS[AdminRoute.ResetPassword]

export const metadata: Metadata = { title: COPY.title }

export default function ResetPasswordPage({ searchParams }: PageProps<'/admin/reset-password'>) {
  return (
    <AuthCard title={COPY.title} description={COPY.description}>
      <Suspense fallback={<AuthFormSkeleton />}>
        <ResetPasswordContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  )
}
