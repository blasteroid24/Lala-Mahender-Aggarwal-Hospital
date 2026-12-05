import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WEBSITE_COPY, publicSectionHref } from '@/constants/admin/website'
import type { EditorWithPreviewProps } from '@/types/admin/website'
import { PreviewPane } from './PreviewPane'

/** An editor on the left and the live website on the right (wide screens); smaller screens get a link instead. */
export function EditorWithPreview({ back, previewPath, anchor, children }: EditorWithPreviewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {back ? (
          <Button variant="ghost" size="sm" nativeButton={false} render={<Link href={back.href} />}>
            <ArrowLeft aria-hidden /> {WEBSITE_COPY.back(back.label)}
          </Button>
        ) : (
          <span />
        )}
        <Button
          variant="outline"
          size="sm"
          className="rounded-full xl:hidden"
          nativeButton={false}
          render={<a href={publicSectionHref(previewPath, anchor)} target="_blank" rel="noreferrer" />}
        >
          {WEBSITE_COPY.preview} <ExternalLink aria-hidden />
        </Button>
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-5">{children}</div>
        <div className="sticky top-24 hidden h-[calc(100svh-7.5rem)] xl:block">
          <PreviewPane path={previewPath} anchor={anchor} />
        </div>
      </div>
    </div>
  )
}
