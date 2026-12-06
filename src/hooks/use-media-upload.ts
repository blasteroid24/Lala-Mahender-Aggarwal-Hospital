'use client'

import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { MEDIA_MESSAGES } from '@/constants/admin/media'
import { ActionStatus, type AdminModule } from '@/enums/admin'
import { finaliseUpload, requestUpload } from '@/server/actions/media'
import type { MediaPreview } from '@/types/admin/content'

/**
 * Uploads one image the D-011 way: ask the server for a presigned URL, PUT the file straight to storage (so large
 * files skip the serverless body limit), then let the server check it and make the WebP sizes.
 */
export function useMediaUpload(module: AdminModule) {
  const [isUploading, setIsUploading] = useState(false)

  const upload = useCallback(
    async (file: File, alt: string, replaceId?: string): Promise<MediaPreview | null> => {
      setIsUploading(true)
      try {
        const requested = await requestUpload({ contentType: file.type, bytes: file.size, module })
        if (requested.status !== ActionStatus.Success || !requested.target) {
          toast.error(requested.message)
          return null
        }
        const put = await fetch(requested.target.url, {
          method: 'PUT',
          body: file,
          headers: { 'Content-Type': requested.target.contentType },
        })
        if (!put.ok) {
          toast.error(MEDIA_MESSAGES.uploadFailed)
          return null
        }
        const result = await finaliseUpload({
          key: requested.target.key,
          originalName: file.name,
          alt,
          module,
          replaceId,
        })
        if (result.status !== ActionStatus.Success || !result.media) {
          toast.error(result.message)
          return null
        }
        toast.success(result.message)
        return result.media
      } catch {
        toast.error(MEDIA_MESSAGES.uploadFailed)
        return null
      } finally {
        setIsUploading(false)
      }
    },
    [module],
  )

  return { upload, isUploading }
}
