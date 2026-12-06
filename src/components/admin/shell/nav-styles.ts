/**
 * Roomier items. Their backgrounds come from the gliding pills in `NavHighlight` (not from :hover / data-active),
 * so the base hover / active fills are switched off; the icon gives a small nudge on hover.
 */
export const NAV_ITEM_CLASS =
  'relative isolate h-9 rounded-xl transition-[color,width,height,padding] hover:bg-transparent active:bg-transparent data-active:bg-transparent data-active:text-primary data-open:hover:bg-transparent [&>svg]:transition-transform [&>svg]:duration-200 hover:[&>svg:first-of-type]:scale-110 active:[&>svg:first-of-type]:scale-95'

/** The current-page pill: a soft spring that flows down (or up) to the new item. */
export const NAV_ACTIVE_SPRING = { type: 'spring', stiffness: 420, damping: 34, mass: 0.9 } as const
/** The hover pill follows the pointer quickly. */
export const NAV_HOVER_SPRING = { type: 'spring', stiffness: 600, damping: 42 } as const
