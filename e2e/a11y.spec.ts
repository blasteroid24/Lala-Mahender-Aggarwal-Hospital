import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { ADMIN_THEME_STORAGE_KEY } from '@/constants/admin/shell'
import { editorHref } from '@/constants/admin/editor-routes'
import { AdminRoute, ThemeMode } from '@/enums/admin'
import { AppRoute } from '@/enums/routes'
import { EditTarget } from '@/enums/edit-target'
import { WebsitePage } from '@/enums/website'
import { ADMIN_STATE_FILE, hasAdmin } from './helpers'

/** WCAG 2.1 A + AA, the bar the site and panel are held to. */
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

/** Let entrance animations finish, so axe sees final colours, not half-faded text. */
const SETTLE_MS = 1500

async function violations(page: Page) {
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(SETTLE_MS)
  const { violations } = await new AxeBuilder({ page })
    .withTags(WCAG_TAGS)
    // The admin's live preview frames the public site, which is audited on its own
    .exclude('iframe')
    .analyze()
  return violations.map((violation) => ({
    rule: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.slice(0, 5).map((node) => ({
      target: node.target.join(' '),
      html: node.html.slice(0, 160),
      why: node.failureSummary?.split('\n').slice(1).join(' '),
    })),
  }))
}

const PUBLIC_PAGES = [AppRoute.Home, AppRoute.About, AppRoute.Specialities, AppRoute.Contact]

for (const path of PUBLIC_PAGES) {
  test(`public ${path} has no WCAG AA violations`, async ({ page }) => {
    await page.goto(path)
    expect(await violations(page)).toEqual([])
  })
}

const ADMIN_PAGES = [
  AdminRoute.Overview,
  AdminRoute.Editor,
  editorHref(WebsitePage.Home, EditTarget.HomeFaq),
  editorHref(WebsitePage.Home, EditTarget.HomeBanner),
  editorHref(WebsitePage.Home, EditTarget.Footer),
  editorHref(WebsitePage.About, EditTarget.AboutIntro),
  AdminRoute.Media,
  AdminRoute.Users,
  AdminRoute.ActivityLog,
  AdminRoute.Profile,
]

test('the admin sign-in screen has no WCAG AA violations', async ({ page }) => {
  await page.goto(AdminRoute.Login)
  expect(await violations(page)).toEqual([])
})

test.describe('admin', () => {
  test.skip(!hasAdmin, 'Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to audit the admin panel')
  test.use({ storageState: ADMIN_STATE_FILE })

  for (const theme of [ThemeMode.Dark, ThemeMode.Light]) {
    test(`admin screens have no WCAG AA violations (${theme})`, async ({ page }) => {
      await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [ADMIN_THEME_STORAGE_KEY, theme])
      const found: Record<string, Awaited<ReturnType<typeof violations>>> = {}
      for (const path of ADMIN_PAGES) {
        await page.goto(path)
        const pageViolations = await violations(page)
        if (pageViolations.length) found[path] = pageViolations
      }
      expect(found).toEqual({})
    })
  }
})
