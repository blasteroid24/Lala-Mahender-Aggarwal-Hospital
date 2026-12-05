import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AuthCard } from '@/components/admin/auth/AuthCard'
import { AuthFormSkeleton } from '@/components/admin/auth/AuthFormSkeleton'
import { TwoFactorSetupContent } from '@/components/admin/auth/TwoFactorSetupContent'
import { AUTH_SCREENS } from '@/constants/admin/auth'
import { AdminRoute } from '@/enums/admin'

const COPY = AUTH_SCREENS[AdminRoute.TwoFactorSetup]

export const metadata: Metadata = { title: COPY.title }

export default function TwoFactorSetupPage() {
  return (
    <AuthCard title={COPY.title} description={COPY.description}>
      <Suspense fallback={<AuthFormSkeleton />}>
        <TwoFactorSetupContent />
      </Suspense>
    </AuthCard>
  )
}
