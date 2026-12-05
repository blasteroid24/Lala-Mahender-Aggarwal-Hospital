'use client'

import { useEffect, useState } from 'react'
import { ExternalLink, Monitor, RotateCw, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CONTENT_SAVED_EVENT, PREVIEW_VERSION_PARAM, WEBSITE_COPY, publicSectionHref } from '@/constants/admin/website'
import { PreviewDevice } from '@/enums/website'
import type { PreviewPaneProps } from '@/types/admin/website'
import { PreviewFrame } from './PreviewFrame'

const DEVICES = [
  { device: PreviewDevice.Desktop, label: WEBSITE_COPY.desktop, icon: Monitor },
  { device: PreviewDevice.Phone, label: WEBSITE_COPY.phone, icon: Smartphone },
]

/** Live preview beside an editor: the real page at the section being edited, reloaded after every save. */
export function PreviewPane({ path, anchor }: PreviewPaneProps) {
  const [device, setDevice] = useState(PreviewDevice.Desktop)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    const reload = () => setVersion((current) => current + 1)
    window.addEventListener(CONTENT_SAVED_EVENT, reload)
    return () => window.removeEventListener(CONTENT_SAVED_EVENT, reload)
  }, [])

  const src = `${path}?${PREVIEW_VERSION_PARAM}=${version}`
  return (
    <section aria-labelledby="preview-title" className="glass flex h-full flex-col gap-3 rounded-[1.75rem] p-3 md:p-4">
      <header className="flex flex-wrap items-center gap-2">
        <div className="mr-auto min-w-0">
          <h2 id="preview-title" className="text-sm font-semibold">
            {WEBSITE_COPY.previewTitle}
          </h2>
          <p className="text-xs text-muted-foreground">{WEBSITE_COPY.previewHint}</p>
        </div>
        <div role="group" aria-label={WEBSITE_COPY.previewTitle} className="flex rounded-full bg-glass-1 p-0.5">
          {DEVICES.map(({ device: value, label, icon: Icon }) => (
            <Button
              key={value}
              type="button"
              size="icon-sm"
              variant={device === value ? 'default' : 'ghost'}
              className="rounded-full"
              aria-pressed={device === value}
              aria-label={label}
              title={label}
              onClick={() => setDevice(value)}
            >
              <Icon aria-hidden />
            </Button>
          ))}
        </div>
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          aria-label={WEBSITE_COPY.refresh}
          title={WEBSITE_COPY.refresh}
          onClick={() => setVersion((current) => current + 1)}
        >
          <RotateCw aria-hidden />
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          nativeButton={false}
          aria-label={WEBSITE_COPY.openInTab}
          title={WEBSITE_COPY.openInTab}
          render={<a href={publicSectionHref(path, anchor)} target="_blank" rel="noreferrer" />}
        >
          <ExternalLink aria-hidden />
        </Button>
      </header>
      <PreviewFrame key={device} src={src} anchor={anchor} device={device} title={WEBSITE_COPY.previewFrame(path)} />
    </section>
  )
}
