/**
 * Fills an empty database with the site's current content and uploads its images to storage.
 * Refuses to run on a database that already has content, so it can never overwrite admin edits.
 */
import './load-env'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { count } from 'drizzle-orm'
import { db } from '@/db'
import * as schema from '@/db/schema'
import {
  seedAboutValues,
  seedFacilities,
  seedFaqs,
  seedHeroSlides,
  seedMilestones,
  seedQualityPoints,
  seedQuickLinks,
  seedSettings,
  seedSpecialities,
  seedStats,
  seedTestimonials,
} from '@/db/seed/data'
import { SEED_IMAGE_ALT, SEED_IMAGE_DIR } from '@/db/seed/images'
import { SettingKey } from '@/enums/content'
import { SeedImage } from '@/enums/seed'
import { settingSchemas } from '@/schemas/settings'
import { processImage } from '@/server/media/process'

const withPosition = <T extends object>(rows: T[]) => rows.map((row, position) => ({ ...row, position }))

async function uploadImages() {
  const ids = new Map<SeedImage, string>()
  for (const image of Object.values(SeedImage)) {
    const file = await readFile(path.join(SEED_IMAGE_DIR, image))
    const values = await processImage({ file, originalName: image, alt: SEED_IMAGE_ALT[image] })
    const [row] = await db
      .insert(schema.media)
      .values(values)
      .onConflictDoUpdate({ target: schema.media.key, set: { alt: values.alt } })
      .returning({ id: schema.media.id })
    ids.set(image, row.id)
    console.info(`  uploaded ${image} (${values.variants.length} sizes)`)
  }
  return (image: SeedImage) => {
    const id = ids.get(image)
    if (!id) throw new Error(`Image ${image} was not uploaded`)
    return id
  }
}

async function main() {
  const [{ value: existing }] = await db.select({ value: count() }).from(schema.settings)
  if (existing > 0) {
    console.info('The database already has content — nothing to seed. Run `pnpm infra:reset` to start over.')
    return
  }

  console.info('Uploading images…')
  const imageId = await uploadImages()

  const { ogImage, ...seo } = seedSettings[SettingKey.Seo]
  const { primaryImage, secondaryImage, ...aboutIntro } = seedSettings[SettingKey.AboutIntro]
  const settingValues = {
    [SettingKey.Branding]: seedSettings[SettingKey.Branding],
    [SettingKey.HomeHeadings]: seedSettings[SettingKey.HomeHeadings],
    [SettingKey.SpecialitiesHero]: seedSettings[SettingKey.SpecialitiesHero],
    [SettingKey.ContactHero]: seedSettings[SettingKey.ContactHero],
    [SettingKey.Contact]: seedSettings[SettingKey.Contact],
    [SettingKey.Hours]: seedSettings[SettingKey.Hours],
    [SettingKey.Socials]: seedSettings[SettingKey.Socials],
    [SettingKey.Seo]: { ...seo, ogImageId: imageId(ogImage) },
    [SettingKey.AboutIntro]: {
      ...aboutIntro,
      primaryImageId: imageId(primaryImage),
      secondaryImageId: imageId(secondaryImage),
    },
  }

  console.info('Writing content…')
  await db.transaction(async (tx) => {
    await tx
      .insert(schema.settings)
      .values(Object.values(SettingKey).map((key) => ({ key, value: settingSchemas[key].parse(settingValues[key]) })))
    await tx
      .insert(schema.heroSlides)
      .values(withPosition(seedHeroSlides.map(({ image, ...slide }) => ({ ...slide, imageId: imageId(image) }))))
    await tx.insert(schema.quickLinks).values(withPosition(seedQuickLinks))
    await tx.insert(schema.specialities).values(withPosition(seedSpecialities))
    await tx.insert(schema.stats).values(withPosition(seedStats))
    await tx
      .insert(schema.facilities)
      .values(withPosition(seedFacilities.map(({ image, ...facility }) => ({ ...facility, imageId: imageId(image) }))))
    await tx.insert(schema.qualityPoints).values(withPosition(seedQualityPoints))
    await tx.insert(schema.testimonials).values(withPosition(seedTestimonials))
    await tx.insert(schema.faqs).values(withPosition(seedFaqs))
    await tx.insert(schema.aboutValues).values(withPosition(seedAboutValues))
    await tx.insert(schema.milestones).values(withPosition(seedMilestones))
  })
  console.info('Seed complete.')
}

try {
  await main()
} finally {
  await db.$client.end()
}
