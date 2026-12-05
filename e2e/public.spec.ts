import { expect, test } from '@playwright/test'
import { AppRoute } from '@/enums/routes'

const PUBLIC_PAGES = [AppRoute.Home, AppRoute.About, AppRoute.Specialities, AppRoute.Contact]

/** A class only the admin stylesheet defines — if it shows up on a public page, admin CSS leaked into the site. */
const ADMIN_ONLY_CSS = '.glass-hero'

for (const path of PUBLIC_PAGES) {
  test(`${path} loads no admin code and sends the security headers`, async ({ page }) => {
    const assets: string[] = []
    page.on('response', (response) => {
      const type = response.request().resourceType()
      if (type === 'stylesheet' || type === 'script') assets.push(response.url())
    })
    const response = await page.goto(path)
    const headers = response?.headers() ?? {}
    expect(headers['content-security-policy']).toContain("frame-ancestors 'self'")
    expect(headers['x-frame-options']).toBe('SAMEORIGIN')
    expect(headers['x-content-type-options']).toBe('nosniff')

    await page.waitForLoadState('networkidle')
    expect(assets.some((url) => url.includes('/admin'))).toBe(false)
    const styles = await Promise.all(
      assets.filter((url) => url.endsWith('.css')).map(async (url) => (await page.request.get(url)).text()),
    )
    expect(styles.some((css) => css.includes(ADMIN_ONLY_CSS))).toBe(false)
  })
}

test('the admin panel is kept out of search engines', async ({ request }) => {
  const response = await request.get('/admin/login')
  expect(response.headers()['x-robots-tag']).toContain('noindex')
})
