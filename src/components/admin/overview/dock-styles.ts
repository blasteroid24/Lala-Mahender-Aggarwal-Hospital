/** A dock tile: glass, lifts on hover with a springy overshoot, presses in on click, stays lifted while open. */
export const DOCK_TILE_CLASS =
  'group glass relative flex items-center gap-3 rounded-2xl py-2.5 pr-4 pl-2.5 text-sm outline-none transition-[translate,scale,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-[0_14px_34px_-14px_var(--color-primary)] focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0 active:scale-[0.96] data-[popup-open]:-translate-y-1 data-[popup-open]:ring-1 data-[popup-open]:ring-primary/40'

/** The tile's icon square: tilts and grows a little on hover. */
export const DOCK_ICON_CLASS =
  'grid size-10 shrink-0 place-items-center rounded-xl bg-glass-3 text-primary ring-1 ring-glass-border transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 [&_svg]:size-5'

/** A row inside a dock menu; `--i` (its index) staggers the entrance. */
export const DOCK_ITEM_CLASS =
  'dock-menu-item group/item flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-glass-3 focus-visible:bg-glass-3 focus-visible:outline-none'
