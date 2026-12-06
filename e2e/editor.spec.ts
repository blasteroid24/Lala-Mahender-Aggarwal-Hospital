import { expect, test } from '@playwright/test'
import { CONTACT_EDITOR } from '@/constants/admin/editors'
import { EDITOR_COPY } from '@/constants/admin/editor'
import { VISUAL_EDITOR_COPY } from '@/constants/admin/visual-editor'
import { EDIT_ATTR } from '@/constants/edit-targets'
import { editorHref } from '@/constants/admin/editor-routes'
import { AdminRoute } from '@/enums/admin'
import { EditTarget } from '@/enums/edit-target'
import { AppRoute } from '@/enums/routes'
import { WebsitePage } from '@/enums/website'
import { ADMIN_STATE_FILE, hasAdmin, publishAll } from './helpers'

test.skip(!hasAdmin, 'Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to run the visual editor tests')
test.use({ storageState: ADMIN_STATE_FILE })

const region = (target: EditTarget) => `[${EDIT_ATTR.target}="${target}"] > *`

test('click the footer → edit hours → draft only in the preview → publish → on the website', async ({
  page,
  context,
}) => {
  const marker = `Mon – Sat · e2e ${Date.now()}`
  await page.goto(AdminRoute.Editor)
  const preview = page.frameLocator('iframe')

  // Click the footer in the preview: its panel opens on the left
  await preview
    .locator(region(EditTarget.Footer))
    .first()
    .click({ position: { x: 40, y: 40 } })
  await expect(page).toHaveURL(new RegExp(`target=${EditTarget.Footer}`))
  const opd = page.getByRole('textbox', { name: CONTACT_EDITOR.hours.opd })
  const original = await opd.inputValue()

  await opd.fill(marker)
  await page.getByRole('button', { name: EDITOR_COPY.saveDraft }).nth(1).click()
  await expect(page.getByRole('button', { name: VISUAL_EDITOR_COPY.changes(1) })).toBeVisible()
  await expect(preview.getByText(marker).first()).toBeVisible()

  // Visitors still see the old hours
  const site = await context.newPage()
  await site.goto(AppRoute.Contact)
  await expect(site.getByText(marker)).toHaveCount(0)

  await publishAll(page)
  await site.reload()
  await expect(site.getByText(marker).first()).toBeVisible()

  // Put the original back the same way
  await opd.fill(original)
  await page.getByRole('button', { name: EDITOR_COPY.saveDraft }).nth(1).click()
  await expect(page.getByRole('button', { name: VISUAL_EDITOR_COPY.changes(1) })).toBeVisible()
  await publishAll(page)
  await site.reload()
  await expect(site.getByText(marker)).toHaveCount(0)
})

test('the website carries no editor markers', async ({ page }) => {
  for (const path of [AppRoute.Home, AppRoute.About, AppRoute.Specialities, AppRoute.Contact]) {
    await page.goto(path)
    await expect(page.locator(`[${EDIT_ATTR.target}]`)).toHaveCount(0)
  }
})

test('old page and section links open the same part in the editor', async ({ page }) => {
  await page.goto('/admin/pages/home/faqs')
  await expect(page).toHaveURL(
    (url) => `${url.pathname}${url.search}` === editorHref(WebsitePage.Home, EditTarget.HomeFaq),
  )
  await page.goto('/admin/hospital-details')
  await expect(page).toHaveURL(
    (url) => `${url.pathname}${url.search}` === editorHref(WebsitePage.Home, EditTarget.Footer),
  )
})
