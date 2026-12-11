/** A readable heading for pages that have no explicit Markdown title. */
export function chapterTitle(content: string, chapterNumber: number): string {
  const heading = content.match(/^#{1,3}\s+(.+)$/m)?.[1]?.trim()
  if (heading) return heading

  const firstLine = content.split('\n').map((line) => line.trim()).find(Boolean) ?? ''
  const clean = firstLine
    .replace(/^(?:\[[^\]]+\.(?:jpe?g|png|webp|heic)\])+/i, '')
    .replace(/\[\[photo:\d+\|([^\]]+)\]\]/g, '$1')
    .replace(/^[* _>]+/, '')
    .trim()
  const firstPhrase = clean.split(/[。！？!?，,：:]/)[0]?.trim() ?? ''
  return firstPhrase.slice(0, 18) || `第 ${chapterNumber} 章`
}
