/**
 * Site-wide on/off switches. Flip these instead of deleting code.
 *
 * - showDoctors: doctor listings will come from the HMIS integration later.
 *   While false, the Doctors section, "Find a Doctor" link and /doctors page are hidden.
 * - showBooking: online booking forms/buttons and package prices. While false,
 *   calls-to-action fall back to Call / WhatsApp / Directions.
 */
export const features = {
  showDoctors: false,
  showBooking: false,
}
