/**
 * Splits a heading around its highlighted words (their last occurrence), so they can be styled.
 * When the words are blank or not in the heading, the whole heading is `before`.
 */
export function splitAccent(title: string, accent: string) {
  const index = accent ? title.lastIndexOf(accent) : -1
  if (index < 0) return { before: title, accent: '', after: '' }
  return { before: title.slice(0, index), accent, after: title.slice(index + accent.length) }
}
