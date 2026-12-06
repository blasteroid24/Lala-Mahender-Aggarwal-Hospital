import { Suspense } from 'react'
import type { Metadata } from 'next'
import { forbidden } from 'next/navigation'
import { PanelSkeleton } from '@/components/admin/PanelSkeleton'
import { TargetEditors } from '@/components/admin/visual-editor/TargetEditors'
import { VisualEditor } from '@/components/admin/visual-editor/VisualEditor'
import { adminPageTitle } from '@/constants/admin/navigation'
import { EDITOR_PARAMS, findEditTarget, findEditorPage } from '@/constants/admin/visual-editor'
import { AccessLevel, AdminRoute } from '@/enums/admin'
import { EditTarget } from '@/enums/edit-target'
import { editorTargets } from '@/lib/edit-marks'
import { hasAccess } from '@/lib/permissions'
import { getDrafts } from '@/server/actions/drafts'
import { requireAdmin } from '@/server/auth/session'

export const metadata: Metadata = { title: adminPageTitle(AdminRoute.Editor) }

type EditorRouteProps = { searchParams: Promise<Record<string, string | string[] | undefined>> }

const single = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

async function EditorContent({ searchParams }: EditorRouteProps) {
  const admin = await requireAdmin()
  const params = await searchParams
  const { page } = findEditorPage(single(params[EDITOR_PARAMS.page]))
  const targets = editorTargets(admin, page)
  if (!targets.length) forbidden()

  // Only parts this user can see open; page settings need the branding section
  const requested = findEditTarget(single(params[EDITOR_PARAMS.target]))
  const target =
    requested &&
    (targets.some((item) => item.key === requested.key) ||
      (requested.key === EditTarget.PageSettings &&
        requested.modules.some((module) => hasAccess(admin, module, AccessLevel.View))))
      ? requested.key
      : null

  return (
    <VisualEditor
      page={page}
      target={target}
      targets={targets}
      drafts={await getDrafts()}
      panel={target ? <TargetEditors key={target} target={target} admin={admin} /> : null}
    />
  )
}

export default function EditorPage(props: EditorRouteProps) {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <EditorContent {...props} />
    </Suspense>
  )
}
