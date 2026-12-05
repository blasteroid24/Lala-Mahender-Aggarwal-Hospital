import 'server-only'
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { MEDIA_CACHE_CONTROL, PRESIGN_EXPIRES_SECONDS } from '@/constants/media'
import { env } from '@/env'

const CONTENT_LENGTH_HEADER = 'content-length'

/** One S3 client for SeaweedFS (local) and Cloudflare R2 (production) — D-011. */
export const s3 = new S3Client({
  endpoint: env.S3_ENDPOINT,
  region: env.S3_REGION,
  // SeaweedFS needs path-style URLs; R2 accepts them too
  forcePathStyle: true,
  credentials: { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY },
  // By default the SDK signs a checksum into presigned PUT URLs — of an empty body, since it can't see the file the
  // browser will send — so the real upload is rejected. Only add checksums where an operation requires them.
  requestChecksumCalculation: 'WHEN_REQUIRED',
  responseChecksumValidation: 'WHEN_REQUIRED',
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

/** Bytes of a stored object (an upload being finalised, a logo turned into icons). */
export async function getObjectBytes(key: string): Promise<Uint8Array> {
  const { Body } = await s3.send(new GetObjectCommand({ Bucket: env.S3_BUCKET, Key: key }))
  if (!Body) throw new Error(`Object ${key} is empty`)
  return Body.transformToByteArray()
}

/** Size in bytes of a stored object, without downloading it. */
export async function getObjectSize(key: string): Promise<number> {
  const { ContentLength } = await s3.send(new HeadObjectCommand({ Bucket: env.S3_BUCKET, Key: key }))
  return ContentLength ?? 0
}

export async function deleteObject(key: string) {
  await s3.send(new DeleteObjectCommand({ Bucket: env.S3_BUCKET, Key: key }))
}

/** URL the browser can PUT an original upload to directly (bypasses the ~4.5 MB function body limit, D-003). */
export function presignPut(key: string, contentType: string, bytes: number) {
  // The declared size is signed in, so the browser can only PUT a file of exactly that size (already capped by zod)
  return getSignedUrl(
    s3,
    new PutObjectCommand({ Bucket: env.S3_BUCKET, Key: key, ContentType: contentType, ContentLength: bytes }),
    { expiresIn: PRESIGN_EXPIRES_SECONDS, signableHeaders: new Set([CONTENT_LENGTH_HEADER]) },
  )
}

/** Public URL of a stored object. */
export function publicUrl(key: string) {
  return `${env.MEDIA_PUBLIC_BASE_URL.replace(/\/$/, '')}/${key}`
}
