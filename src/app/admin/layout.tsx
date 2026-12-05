import type { Metadata, Viewport } from 'next'
import { adminFontVariables } from '@/app/fonts'
import { AdminBackdrop } from '@/components/admin/shell/AdminBackdrop'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ADMIN_PANEL_LABEL, adminTitleTemplate } from '@/constants/admin/shell'
import { SITE_LANGUAGE } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getSetting, getSiteIcons } from '@/server/content/settings'
import type { AdminLayoutProps } from '@/types/admin/shell'
import './admin.css'

export async function generateMetadata(): Promise<Metadata> {
  const [branding, icons] = await Promise.all([getSetting(SettingKey.Branding), getSiteIcons()])
  return {
    title: { default: ADMIN_PANEL_LABEL, template: adminTitleTemplate(branding.shortName) },
    icons,
    robots: { index: false, follow: false },
  }
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
}

/** Root layout of the admin panel — its own <html>, stylesheet and theme, separate from the public site. */
export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    // next-themes sets the theme class on <html> before hydration
    <html lang={SITE_LANGUAGE} className={adminFontVariables} suppressHydrationWarning>
      <body>
        <AdminBackdrop />
        <ThemeProvider>
          <TooltipProvider>
            {/* Sliding sidebar highlight, folding menus (motion, lazy-loaded; honours reduced motion) */}
            <MotionProvider>{children}</MotionProvider>
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
