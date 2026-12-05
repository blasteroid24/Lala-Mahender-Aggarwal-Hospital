import { randomBytes } from 'node:crypto'
import { expect, test } from '@playwright/test'
import sharp from 'sharp'
import { MEDIA_COPY, MEDIA_MESSAGES } from '@/constants/admin/media'
import { AdminRoute } from '@/enums/admin'
import { ADMIN_STATE_FILE, hasAdmin } from './helpers'

test.skip(!hasAdmin, 'Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to run the media tests')
test.use({ storageState: ADMIN_STATE_FILE })

const SIDE_PX = 320

/** A PNG of random noise — new bytes every run, so it's never matched to an earlier upload. */
async function noisePng() {
  const raw = randomBytes(SIDE_PX * SIDE_PX * 3)
  return sharp(raw, { raw: { width: SIDE_PX, height: SIDE_PX, channels: 3 } })
    .png()
    .toBuffer()
}

test('uploads an image to the library, then moves it to the bin', async ({ page }) => {
  const name = `e2e-${Date.now()}.png`
  await page.goto(AdminRoute.Media)

  await page.getByRole('button', { name: MEDIA_COPY.upload }).click()
  const dialog = page.getByRole('dialog')
  await dialog.locator('input[type="file"]').setInputFiles({ name, mimeType: 'image/png', buffer: await noisePng() })
  await dialog.getByLabel(MEDIA_COPY.altLabel).fill('Random test pattern')
  await dialog.getByRole('button', { name: MEDIA_COPY.uploadSubmit }).click()
  await expect(page.getByText(MEDIA_MESSAGES.uploaded).first()).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()

  await page.getByRole('button', { name: `${MEDIA_COPY.openPrefix} ${name}` }).click()
  await page.getByRole('button', { name: MEDIA_COPY.delete }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: MEDIA_COPY.deleteConfirm.confirm }).click()
  await expect(page.getByText(MEDIA_MESSAGES.deleted).first()).toBeVisible()
})

test('refuses a file that isn’t an image, whatever its name says', async ({ page }) => {
  await page.goto(AdminRoute.Media)
  await page.getByRole('button', { name: MEDIA_COPY.upload }).click()
  const dialog = page.getByRole('dialog')
  await dialog
    .locator('input[type="file"]')
    .setInputFiles({ name: 'drawing.svg', mimeType: 'image/svg+xml', buffer: Buffer.from('<svg onload="x()"/>') })
  await expect(dialog.getByText(MEDIA_MESSAGES.wrongType)).toBeVisible()
})
