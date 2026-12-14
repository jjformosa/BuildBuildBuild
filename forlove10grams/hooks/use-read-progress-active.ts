'use client'

import { useState, useEffect, useRef } from 'react'

/**
 * Read progress for single-page readers: a page counts as read once it
 * becomes the active page. Same /api/progress contract as useReadProgress.
 */
export function useReadProgressActive(bookId: string, activePageId: string | null) {
  const [readPageIds, setReadPageIds] = useState<string[]>([])
  const markedRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    if (!bookId) return
    fetch(`/api/progress?bookId=${encodeURIComponent(bookId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.readPageIds) return
        ;(data.readPageIds as string[]).forEach((id) => markedRef.current.add(id))
        setReadPageIds(Array.from(markedRef.current))
      })
      .catch(() => {})
  }, [bookId])

  useEffect(() => {
    if (!activePageId || markedRef.current.has(activePageId)) return
    const pageId = activePageId
    markedRef.current.add(pageId)
    setReadPageIds(Array.from(markedRef.current))
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId, pageId }),
    }).catch(() => {
      markedRef.current.delete(pageId)
      setReadPageIds(Array.from(markedRef.current))
    })
  }, [bookId, activePageId])

  return readPageIds
}
