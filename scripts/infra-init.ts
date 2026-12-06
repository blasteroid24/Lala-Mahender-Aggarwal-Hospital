/** One-shot setup for the local storage: create the media bucket and allow browser uploads from the dev server. */
import './load-env'
import { CreateBucketCommand, HeadBucketCommand, PutBucketCorsCommand } from '@aws-sdk/client-s3'
import { env } from '@/env'
import { s3 } from '@/server/storage'

const DEV_ORIGIN = 'http://localhost:3000'
const CORS_MAX_AGE_SECONDS = 3600

async function ensureBucket() {
  try {
    await s3.send(new HeadBucketCommand({ Bucket: env.S3_BUCKET }))
    console.info(`Bucket ${env.S3_BUCKET} already exists`)
  } catch {
    await s3.send(new CreateBucketCommand({ Bucket: env.S3_BUCKET }))
    console.info(`Created bucket ${env.S3_BUCKET}`)
  }
}

async function applyCors() {
  await s3.send(
    new PutBucketCorsCommand({
      Bucket: env.S3_BUCKET,
      CORSConfiguration: {
        CORSRules: [
          {
            AllowedOrigins: [DEV_ORIGIN],
            AllowedMethods: ['PUT'],
            AllowedHeaders: ['*'],
            MaxAgeSeconds: CORS_MAX_AGE_SECONDS,
          },
          {
            AllowedOrigins: ['*'],
            AllowedMethods: ['GET', 'HEAD'],
            AllowedHeaders: ['*'],
            MaxAgeSeconds: CORS_MAX_AGE_SECONDS,
          },
        ],
      },
    }),
  )
  console.info(`CORS applied (PUT from ${DEV_ORIGIN})`)
}

await ensureBucket()
await applyCors()
