import { expect, test } from '@playwright/test'
import { AUTH_COPY, AUTH_SCREENS } from '@/constants/admin/auth'
import { AUTH_API_BASE_PATH } from '@/constants/auth'
import { HOME_EDITOR, SECTION_HEADING_FIELDS } from '@/constants/admin/editors'
import { DRAFT_RESULTS } from '@/constants/admin/drafts'
import { editorHref } from '@/constants/admin/editor-routes'
import { ADMIN_FORBIDDEN } from '@/constants/admin/shell'
import { DATA_TABLE_LABELS } from '@/constants/admin/data-table'
import { EDITOR_COPY } from '@/constants/admin/editor'
import { ROLE_LABELS, USERS_COPY } from '@/constants/admin/users'
import { AdminRoute, RolePreset } from '@/enums/admin'
import { AppRoute } from '@/enums/routes'
import { EditTarget } from '@/enums/edit-target'
import { WebsitePage } from '@/enums/website'
import { ADMIN_STATE_FILE, hasAdmin, linkFromEmail, publishAll, testEmail } from './helpers'

test.skip(!hasAdmin, 'Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to run the admin journey')
test.use({ storageState: ADMIN_STATE_FILE })

const EDITOR_PASSWORD = 'e2e-editor-password-123'
const NEW_PASSWORD = 'e2e-editor-password-456'
const JOURNEY_TIMEOUT_MS = 180_000
/** Better Auth's email sign-in endpoint, under AUTH_API_BASE_PATH. */
const SIGN_IN_EMAIL_PATH = '/sign-in/email'

/**
 * The whole path a new team member takes: invited by a super admin, sets a password from the email, edits a
 * section and sees it on the website; can't open user management; a password reset signs out their other
 * sessions; deactivation signs them out straight away.
 */
test('invite → accept → edit → public site → password reset → deactivate', async ({ page, browser }) => {
  test.setTimeout(JOURNEY_TIMEOUT_MS)
  const name = 'E2E Admin'
  const email = testEmail('admin')

  // Super admin invites an Admin
  await page.goto(AdminRoute.Users)
  await page.getByRole('button', { name: USERS_COPY.inviteUser }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel(USERS_COPY.invite.name).fill(name)
  await dialog.getByLabel(USERS_COPY.invite.email).fill(email)
  // Editors start with View only (D-014); an Admin can edit content but not manage users
  await dialog.getByRole('combobox', { name: USERS_COPY.invite.role }).click()
  await page.getByRole('option', { name: ROLE_LABELS[RolePreset.Admin], exact: true }).click()
  await dialog.getByRole('button', { name: USERS_COPY.invite.submit }).click()
  await expect(page.getByText(USERS_COPY.results.inviteSent(email))).toBeVisible()

  // The invitee opens the link from the email in their own browser
  const editorContext = await browser.newContext()
  const editor = await editorContext.newPage()
  await editor.goto(await linkFromEmail(email, AdminRoute.AcceptInvite))
  await editor.getByLabel(AUTH_COPY.newPassword).fill(EDITOR_PASSWORD)
  await editor.getByLabel(AUTH_COPY.confirmPassword).fill(EDITOR_PASSWORD)
  await editor.getByRole('button', { name: AUTH_SCREENS[AdminRoute.AcceptInvite].submit }).click()
  await expect(editor).toHaveURL((url) => url.pathname === AdminRoute.Overview, { timeout: 60_000 })

  // Edits the FAQ heading in the visual editor and publishes; the public homepage shows it within seconds
  await editor.goto(editorHref(WebsitePage.Home, EditTarget.HomeFaq))
  const card = editor.getByRole('region', { name: HOME_EDITOR.heading.title })
  const title = card.getByRole('textbox', { name: SECTION_HEADING_FIELDS.title, exact: true })
  const original = await title.inputValue()
  const changed = `${original} ${Date.now()}`
  await title.fill(changed)
  await card.getByRole('button', { name: EDITOR_COPY.saveDraft }).click()
  await expect(editor.getByText(DRAFT_RESULTS.saved).first()).toBeVisible()
  await publishAll(editor)
  const visitor = await browser.newPage()
  await expect
    .poll(async () => {
      await visitor.goto(AppRoute.Home)
      return visitor.getByText(changed).count()
    })
    .toBeGreaterThan(0)
  await title.fill(original)
  await card.getByRole('button', { name: EDITOR_COPY.saveDraft }).click()
  await expect(editor.getByText(DRAFT_RESULTS.saved).first()).toBeVisible()
  await publishAll(editor)

  // Only super admins manage users
  await editor.goto(AdminRoute.Users)
  await expect(editor.getByText(ADMIN_FORBIDDEN.title)).toBeVisible()

  // Resetting the password signs out every other session
  const resetContext = await browser.newContext()
  const reset = await resetContext.newPage()
  await reset.goto(AdminRoute.ForgotPassword)
  await reset.getByLabel(AUTH_COPY.email).fill(email)
  await reset.getByRole('button', { name: AUTH_SCREENS[AdminRoute.ForgotPassword].submit }).click()
  await reset.goto(await linkFromEmail(email, AdminRoute.ResetPassword))
  await reset.getByLabel(AUTH_COPY.newPassword).fill(NEW_PASSWORD)
  await reset.getByLabel(AUTH_COPY.confirmPassword).fill(NEW_PASSWORD)
  await reset.getByRole('button', { name: AUTH_SCREENS[AdminRoute.ResetPassword].submit }).click()
  await expect(reset).toHaveURL((url) => url.pathname === AdminRoute.Login)
  await editor.goto(AdminRoute.Overview)
  await expect(editor).toHaveURL((url) => url.pathname === AdminRoute.Login)
  // A new session with the new password (through the API: the UI sign-in is covered above)
  const laterContext = await browser.newContext()
  const signedIn = await laterContext.request.post(`${AUTH_API_BASE_PATH}${SIGN_IN_EMAIL_PATH}`, {
    data: { email, password: NEW_PASSWORD },
    headers: { origin: new URL(AppRoute.Home, editor.url()).origin },
  })
  expect(signedIn.ok()).toBe(true)
  const later = await laterContext.newPage()
  await later.goto(AdminRoute.Overview)
  await expect(later).toHaveURL((url) => url.pathname === AdminRoute.Overview)

  // Deactivating signs them out straight away
  await page.goto(AdminRoute.Users)
  await page.getByPlaceholder(USERS_COPY.searchPlaceholder).fill(email)
  await page.getByRole('button', { name: `${DATA_TABLE_LABELS.rowActions}: ${name}` }).click()
  await page.getByRole('menuitem', { name: USERS_COPY.actions.deactivate }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: USERS_COPY.deactivate.confirm }).click()
  await expect(page.getByText(USERS_COPY.results.deactivated(name)).first()).toBeVisible()
  await later.goto(AdminRoute.Overview)
  await expect(later).toHaveURL((url) => url.pathname === AdminRoute.Login)

  await editorContext.close()
  await resetContext.close()
  await laterContext.close()
})
