import { ArrowLeft } from 'lucide-react'
import { LogoMark } from '@/components/site/Logo'
import { ADMIN_PANEL_LABEL } from '@/constants/admin/shell'
import { AUTH_COPY } from '@/constants/admin/auth'
import { SettingKey } from '@/enums/content'
import { AppRoute } from '@/enums/routes'
import { getSetting } from '@/server/content/settings'
import type { AdminLayoutProps } from '@/types/admin/shell'

/** Centred glass card with the brand above it — sign in, accept invite, forgot / reset password. */
export default async function AuthLayout({ children }: AdminLayoutProps) {
  const branding = await getSetting(SettingKey.Branding)
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-4 py-10 lg:items-start lg:pl-[12vw]">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-white p-1 shadow-sm ring-1 ring-black/5">
          <LogoMark className="size-10" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-heading text-lg font-bold">{branding.shortName}</span>
          <span className="text-sm text-muted-foreground">{ADMIN_PANEL_LABEL}</span>
        </span>
      </div>
      <div className="w-full max-w-md">{children}</div>
      <a
        href={AppRoute.Home}
        className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden /> {AUTH_COPY.backToWebsite}
      </a>
    </main>
  )
}
