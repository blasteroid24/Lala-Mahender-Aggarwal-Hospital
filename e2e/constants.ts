/** Shared by the e2e suite and its prepare / clean-up scripts (scripts/e2e-*.ts). */

/** Every user a test creates has an address like this (`testEmail` in helpers.ts); SQL LIKE pattern. */
export const E2E_EMAIL_PATTERN = 'e2e-%@lmah.local'
/** Images uploaded by media.spec.ts; SQL LIKE pattern. */
export const E2E_IMAGE_PATTERN = 'e2e-%.png'
/** When the current run started (written by e2e-prepare): clean-up removes activity and versions from then on. */
export const E2E_RUN_STARTED_FILE = 'e2e/.auth/run-started-at'
