/** Dates in the admin panel are always shown in Indian time, so server and browser render the same text. */
export const ADMIN_LOCALE = 'en-IN'
export const ADMIN_TIME_ZONE = 'Asia/Kolkata'
/** India has no daylight saving, so a fixed offset turns a picked date into the right instant. */
export const ADMIN_UTC_OFFSET = '+05:30'
export const MS_PER_DAY = 24 * 60 * 60 * 1000
