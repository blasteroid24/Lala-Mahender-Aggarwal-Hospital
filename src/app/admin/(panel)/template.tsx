import type { ReactNode } from 'react'

/** Re-mounted on every navigation between admin screens, so each new screen settles in (admin.css). */
export default function PanelTemplate({ children }: { children: ReactNode }) {
  return <div className="admin-page-enter">{children}</div>
}
