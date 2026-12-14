/**
 * Derive a display title from a page's markdown content.
 * Uses the first `#`–`###` heading line and removes it from the body.
 * Falls back to `第 N 頁` when the page has no heading.
 */
export function splitPageHeading(
  content: string,
  pageNumber: number,
): { title: string; body: string } {
  const match = content.match(/^[ \t]*#{1,3}[ \t]+(.+?)[ \t]*$/m)
  if (!match || match.index === undefined) {
    return { title: `第 ${pageNumber} 頁`, body: content }
  }
  const body = (content.slice(0, match.index) + content.slice(match.index + match[0].length))
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return { title: match[1], body }
}

/** `2026-07-27` → `2026.07.27` */
export function formatPageDate(iso: string | null | undefined): string | null {
  return iso ? iso.replaceAll('-', '.') : null
}
