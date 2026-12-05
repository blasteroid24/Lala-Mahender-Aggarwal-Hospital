/**
 * Site-wide on/off switches. Flip these instead of deleting code.
 *
 * - showDoctors: doctor listings will come from the HMIS integration later.
 *   While false, the Doctors section, "Find a Doctor" link and /doctors page are hidden.
 * - showBooking: online booking forms/buttons and package prices. While false,
 *   calls-to-action fall back to Call / WhatsApp / Directions.
 * - siteIntro: the full logo builds itself over the page (about 3 s) on the first visit of each browser tab.
 *   Visitors who ask for reduced motion never see it.
 */
export const features = {
  showDoctors: false,
  showBooking: false,
  siteIntro: true,
}
