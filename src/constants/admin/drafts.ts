/** `content_drafts.entity_id` of a list's Reorder draft (one per list). */
export const LIST_ENTITY_ID = '*'

/** Messages returned by the draft and publish actions. */
export const DRAFT_RESULTS = {
  saved: 'Saved as a draft — publish to put it on the website.',
  added: (kind: string) => `Added the ${kind} as a draft — publish to put it on the website.`,
  deleted: (kind: string) => `The ${kind} will be deleted when you publish.`,
  removedNew: (kind: string) => `Removed the new ${kind}.`,
  shown: (kind: string) => `The ${kind} will be visible when you publish.`,
  hidden: (kind: string) => `The ${kind} will be hidden when you publish.`,
  reordered: 'New order saved as a draft.',
  restored: 'Earlier version restored as a draft — publish to put it on the website.',
  unchanged: 'No changes left — this matches the website.',
  discarded: 'Draft discarded.',
  discardedAll: (count: number) => `Discarded ${count} ${count === 1 ? 'draft' : 'drafts'}.`,
  nothingToPublish: 'There are no changes you can publish.',
  published: (count: number) => `Published ${count} ${count === 1 ? 'change' : 'changes'} — the website is updated.`,
  skipped: (count: number) =>
    ` ${count} ${count === 1 ? 'change is' : 'changes are'} in sections you can’t edit and stay pending.`,
  conflicts: (count: number) =>
    `${count} ${count === 1 ? 'change was' : 'changes were'} edited by someone else since. Review ${count === 1 ? 'it' : 'them'}, then publish anyway or discard.`,
  failedItem: (label: string, reason: string) => `Nothing was published — “${label}”: ${reason}`,
  orderOf: (many: string) => `Order of ${many}`,
} as const
