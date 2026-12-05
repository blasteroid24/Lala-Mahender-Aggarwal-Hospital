import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AuthCard } from '@/components/admin/auth/AuthCard'
import { AuthFormSkeleton } from '@/components/admin/auth/AuthFormSkeleton'
import { LoginContent } from '@/components/admin/auth/LoginContent'
import { AUTH_SCREENS } from '@/constants/admin/auth'
import { AdminRoute } from '@/enums/admin'

const COPY = AUTH_SCREENS[AdminRoute.Login]

export const metadata: Metadata = { title: COPY.title }

export default function LoginPage({ searchParams }: PageProps<'/admin/login'>) {
  return (
    <AuthCard title={COPY.title} description={COPY.description}>
      <Suspense fallback={<AuthFormSkeleton />}>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  )
}
