import { SectionCard } from '@/components/admin/SectionCard'
import { PROFILE_COPY } from '@/constants/admin/auth'
import { ROLE_LABELS } from '@/constants/admin/users'
import type { ProfileScreenProps } from '@/types/admin/auth'
import { ChangePasswordForm } from './ChangePasswordForm'
import { TwoFactorCard } from './TwoFactorCard'

/** /admin/profile — the signed-in user's own account: details, password, two-step sign-in. */
export function ProfileScreen({ admin, canDisableTwoFactor }: ProfileScreenProps) {
  const details = [
    { label: PROFILE_COPY.account.name, value: admin.name },
    { label: PROFILE_COPY.account.email, value: admin.email },
    { label: PROFILE_COPY.account.role, value: ROLE_LABELS[admin.role] },
  ]
  return (
    <div className="flex flex-col gap-6">
      <SectionCard title={PROFILE_COPY.account.title}>
        <dl className="grid gap-3 sm:grid-cols-3">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{detail.label}</dt>
              <dd className="mt-1 break-words">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </SectionCard>
      <SectionCard title={PROFILE_COPY.twoFactor.title}>
        <TwoFactorCard isEnabled={admin.twoFactorEnabled} canDisableTwoFactor={canDisableTwoFactor} />
      </SectionCard>
      <SectionCard title={PROFILE_COPY.password.title} description={PROFILE_COPY.password.description}>
        <ChangePasswordForm />
      </SectionCard>
    </div>
  )
}
