import { expect, type Page } from '@playwright/test'
import { AUTH_COPY, AUTH_SCREENS } from '@/constants/admin/auth'
import { VISUAL_EDITOR_COPY } from '@/constants/admin/visual-editor'
import { AdminRoute } from '@/enums/admin'

/** The super admin the suite signs in as — never committed: set E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD. */
export const ADMIN = { email: process.env.E2E_ADMIN_EMAIL ?? '', password: process.env.E2E_ADMIN_PASSWORD ?? '' }
export const hasAdmin = Boolean(ADMIN.email && ADMIN.password)

/** The signed-in super admin session saved by auth.setup.ts (gitignored). */
export const ADMIN_STATE_FILE = 'e2e/.auth/admin.json'

/** Mailpit's API (docker compose) — where local invite and reset emails land. */
const MAILPIT_API = process.env.E2E_MAILPIT_URL ?? 'http://localhost:8025/api/v1'

export async function signIn(page: Page, email: string, password: string) {
  await page.goto(AdminRoute.Login)
  await page.getByLabel(AUTH_COPY.email).fill(email)
  await page.getByLabel(AUTH_COPY.password, { exact: true }).fill(password)
  await page.getByRole('button', { name: AUTH_SCREENS[AdminRoute.Login].submit }).click()
  await expect(page).toHaveURL((url) => url.pathname === AdminRoute.Overview, { timeout: 60_000 })
}

/** A unique, recognisable address for a user created by a test run. */
export function testEmail(label: string) {
  // Matches E2E_EMAIL_PATTERN, so e2e-cleanup removes the user afterwards
  return `e2e-${label}-${Date.now()}@lmah.local`
}

type MailpitSearch = { messages: { ID: string }[] }
type MailpitMessage = { Text: string }

/** The first link in the newest email sent to `to` that contains `path` (waits for it to arrive). */
export async function linkFromEmail(to: string, path: string): Promise<string> {
  let link: string | undefined
  await expect
    .poll(
      async () => {
        const search = (await (
          await fetch(`${MAILPIT_API}/search?query=${encodeURIComponent(`to:"${to}"`)}`)
        ).json()) as MailpitSearch
        const latest = search.messages[0]
        if (!latest) return undefined
        const message = (await (await fetch(`${MAILPIT_API}/message/${latest.ID}`)).json()) as MailpitMessage
        link = message.Text.match(new RegExp(`https?://\\S*${path}\\S*`))?.[0]
        return link
      },
      { timeout: 30_000 },
    )
    .toBeTruthy()
  return link ?? ''
}

/** In the visual editor: publishes every pending change the signed-in user can edit. */
export async function publishAll(page: Page) {
  await page.getByRole('button', { name: VISUAL_EDITOR_COPY.publish, exact: true }).click()
  await page
    .getByRole('dialog', { name: VISUAL_EDITOR_COPY.publishTitle })
    .getByRole('button', { name: VISUAL_EDITOR_COPY.publish, exact: true })
    .click()
  await expect(page.getByRole('button', { name: VISUAL_EDITOR_COPY.changes(0) })).toBeVisible()
}
