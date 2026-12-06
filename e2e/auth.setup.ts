import { test as setup } from '@playwright/test'
import { ADMIN, ADMIN_STATE_FILE, hasAdmin, signIn } from './helpers'

/** Signs the super admin in once per run (sign-in is rate-limited) and saves the session for the other tests. */
setup('sign in as super admin', async ({ page }) => {
  setup.skip(!hasAdmin, 'Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to run the admin tests')
  await signIn(page, ADMIN.email, ADMIN.password)
  await page.context().storageState({ path: ADMIN_STATE_FILE })
})
