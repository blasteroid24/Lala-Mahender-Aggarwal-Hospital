import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthCard } from '@/components/admin/auth/AuthCard'
import { TwoFactorForm } from '@/components/admin/auth/TwoFactorForm'
import { AUTH_COPY, AUTH_SCREENS } from '@/constants/admin/auth'
import { AdminRoute } from '@/enums/admin'

const COPY = AUTH_SCREENS[AdminRoute.TwoFactor]

export const metadata: Metadata = { title: COPY.title }

export default function TwoFactorPage() {
  return (
    <AuthCard
      title={COPY.title}
      description={COPY.description}
      footer={
        <Link href={AdminRoute.Login} className="font-medium text-primary hover:underline">
          {AUTH_COPY.backToSignIn}
        </Link>
      }
    >
      <TwoFactorForm />
    </AuthCard>
  )
}
