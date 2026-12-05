import type { AdminModule } from '@/enums/admin'
import type { ActivityEntry } from '@/types/admin/activity'
import type { IconComponent } from '@/types/icons'

/** A shortcut on the home screen. */
export type HomeTask = { label: string; hint: string; icon: IconComponent; href: string; module: AdminModule }

export type HomeScreenProps = {
  firstName: string
  tasks: HomeTask[]
  /** Unpublished changes waiting in the editor; null when the user can't edit any website content. */
  pendingChanges: number | null
  /** null when the user can't see the activity log — the section is then hidden. */
  recentChanges: ActivityEntry[] | null
}

export type RecentChangesProps = { entries: ActivityEntry[] }
