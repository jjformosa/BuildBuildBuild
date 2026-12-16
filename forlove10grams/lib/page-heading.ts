import { chapterTitle } from './chapter-title'

/**
 * Derive a display title from a page's markdown content.
 * 1. The first `#`–`###` heading line, removed from the body.
 * 2. Otherwise the first phrase of the first line. The line is removed only
 *    when it is the whole title (e.g. `CH2光復`), so no prose is lost.
 * 3. Otherwise `第 N 頁`.
 */
export function splitPageHeading(
  content: string,
  pageNumber: number,
): { title: string; body: string } {
  const match = content.match(/^[ \t]*#{1,3}[ \t]+(.+?)[ \t]*$/m)
  if (match && match.index !== undefined) {
    const body = content.slice(0, match.index) + content.slice(match.index + match[0].length)
    return { title: plainText(match[1]), body: tidy(body) }
  }

  const lines = content.split('\n')
  const first = lines.findIndex((line) => line.trim())
  if (first === -1) return { title: `第 ${pageNumber} 頁`, body: content }

  const firstLine = plainText(lines[first]).trim()
  const title = chapterTitle(firstLine, pageNumber).replace(/[* _]+$/, '')
  const isStandalone = title === firstLine.replace(/^[* _>]+|[* _]+$/g, '')
  const body = isStandalone ? tidy(lines.filter((_, i) => i !== first).join('\n')) : content
  return { title, body }
}

/** Markdown links and `[[photo:n|label]]` markers → their label. */
function plainText(text: string): string {
  return text
    .replace(/\[\[photo:\d+\|([^\]]+)\]\]/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
}

function tidy(body: string): string {
  return body.replace(/\n{3,}/g, '\n\n').trim()
}

/** `2026-07-27` → `2026.07.27` */
export function formatPageDate(iso: string | null | undefined): string | null {
  return iso ? iso.replaceAll('-', '.') : null
}
