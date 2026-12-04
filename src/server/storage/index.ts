import 'server-only'
import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { MEDIA_CACHE_CONTROL, PRESIGN_EXPIRES_SECONDS } from '@/constants/media'
import { env } from '@/env'

/** One S3 client for SeaweedFS (local) and Cloudflare R2 (production) — D-011. */
export const s3 = new S3Client({
  endpoint: env.S3_ENDPOINT,
  region: env.S3_REGION,
  // SeaweedFS needs path-style URLs; R2 accepts them too
  forcePathStyle: true,
  credentials: { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY },
})

/** Upload a file from the server (seed, image variants). */
export async function putObject(key: string, body: Uint8Array, contentType: string) {
  await s3.send(
    new PutObjectCommand({
      Bucket: env.S3_BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: MEDIA_CACHE_CONTROL,
    }),
  )
}

export async function deleteObject(key: string) {
  await s3.send(new DeleteObjectCommand({ Bucket: env.S3_BUCKET, Key: key }))
}

/** URL the browser can PUT an original upload to directly (bypasses the ~4.5 MB function body limit, D-003). */
export function presignPut(key: string, contentType: string) {
  return getSignedUrl(s3, new PutObjectCommand({ Bucket: env.S3_BUCKET, Key: key, ContentType: contentType }), {
    expiresIn: PRESIGN_EXPIRES_SECONDS,
  })
}

/** Public URL of a stored object. */
export function publicUrl(key: string) {
  return `${env.MEDIA_PUBLIC_BASE_URL.replace(/\/$/, '')}/${key}`
}
