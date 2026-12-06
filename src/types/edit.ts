import type { ReactNode } from 'react'
import type { EditTarget } from '@/enums/edit-target'

/** Which parts of a preview page are clickable, and whether the signed-in user may change them. Absent on the
 *  public site — then nothing extra is rendered. */
export type EditMarks = Partial<Record<EditTarget, { canEdit: boolean }>>

export type EditRegionProps = { marks?: EditMarks; target: EditTarget; children: ReactNode }
