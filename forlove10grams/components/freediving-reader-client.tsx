'use client'

import { useState, useMemo, useRef, useCallback, useEffect, type CSSProperties } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import remarkGfm from 'remark-gfm'
import { signOut } from 'next-auth/react'
import { Noto_Sans_TC } from 'next/font/google'
import type { ReadPageData } from '@/components/read-page-client'
import { CinemaGallery } from '@/components/cinema-gallery'
import { VideoPlayer } from '@/components/video-player'
import { AudioPlayer } from '@/components/audio-player'
import { BookCloseEnding } from '@/components/book-close-ending'
import { DivingFx, type DivingFxHandle } from '@/components/diving-fx'
import { SeaReef } from '@/components/sea-reef'
import { useReadProgressActive } from '@/hooks/use-read-progress-active'
import { useBackgroundPlaylist } from '@/hooks/use-background-playlist'
import { resolveSlots } from '@/lib/resolve-slots'
import { splitPageHeading, formatPageDate } from '@/lib/page-heading'
import './freediving-reader.css'

const notoSansTC = Noto_Sans_TC({
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  preload: false,
})

const ReactMarkdown = dynamic(() => import('react-markdown'), { ssr: false, loading: () => null })

type Props = {
  bookId: string
  bookTitle: string
  initialPages: ReadPageData[]
  totalCount: number
  viewerNickname: string | null
  viewerMyNickname: string | null
  hasLiked: boolean
  likeCount: number
  isEditor?: boolean
  editorLetter?: string | null
  creatorName?: string | null
  canMessage?: boolean
  initialMessage?: string | null
  messageCreatorName?: string
  messageEditorName?: string | null
  backgroundPlaylist?: { playlistId: string } | null
}

const FETCH_BATCH = 20
const OUT_MS = 280 // old page leaving
const IN_MS = 780 // new page arriving (incl. stagger)

/** Photo that fades in whenever it is (re)mounted — callers key it by src. */
function FadePhoto({ src, onClick }: { src: string; onClick: () => void }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className={`fd-photo${visible ? ' is-visible' : ''}`}
      onClick={onClick}
      draggable={false}
    />
  )
}

export function FreedivingReaderClient({
  bookId, bookTitle, initialPages, totalCount,
  viewerNickname, viewerMyNickname, hasLiked, likeCount, isEditor, editorLetter, creatorName,
  canMessage, initialMessage, messageCreatorName, messageEditorName, backgroundPlaylist,
}: Props) {
  // ── CloudFront signed cookie (needed by video) ───────────────────────────────
  const [tokenReady, setTokenReady] = useState(false)
  useEffect(() => {
    fetch(`/api/books/${bookId}/read-token`)
      .then((r) => { if (r.ok) setTokenReady(true) })
      .catch(() => {})
  }, [bookId])

  // ── Load every page up front: the depth nav needs the full list ──────────────
  const [pages, setPages] = useState<ReadPageData[]>(initialPages)
  const [allLoaded, setAllLoaded] = useState(initialPages.length >= totalCount)
  useEffect(() => {
    if (initialPages.length >= totalCount) return
    let cancelled = false
    ;(async () => {
      let acc = initialPages
      while (!cancelled && acc.length < totalCount) {
        const params = new URLSearchParams({ limit: String(FETCH_BATCH) })
        params.set('after', acc[acc.length - 1]._id)
        const res = await fetch(`/api/books/${bookId}/pages?${params}`).catch(() => null)
        if (!res?.ok) break
        const next: ReadPageData[] = await res.json()
        if (next.length === 0) break
        acc = [...acc, ...next]
        if (!cancelled) setPages(acc)
      }
      if (!cancelled) setAllLoaded(true)
    })()
    return () => { cancelled = true }
  }, [bookId, initialPages, totalCount])

  // ── Navigation state ─────────────────────────────────────────────────────────
  // activeIndex  = where the diver is (target page). activeIndex === pages.length is the ending.
  // shownIndex   = which page is actually on screen; it trails activeIndex while a transition runs.
  const [activeIndex, setActiveIndex] = useState(0)
  const [shownIndex, setShownIndex] = useState(0)
  const [phase, setPhase] = useState<'idle' | 'out' | 'in'>('idle')
  const [dir, setDir] = useState<1 | -1>(1)
  const [photoIdx, setPhotoIdx] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [ready, setReady] = useState(false)

  const shownRef = useRef(0)
  const busyRef = useRef(false)
  const timersRef = useRef<number[]>([])
  const fxRef = useRef<DivingFxHandle>(null)
  // Background sea life: one more kind per like (max 10). Follows the like button on the ending page.
  const [likes, setLikes] = useState(likeCount)
  const readerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 1000) // after the entrance animation
    const timers = timersRef.current
    return () => {
      window.clearTimeout(t)
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const isEnding = allLoaded && pages.length > 0 && shownIndex >= pages.length
  const page = isEnding ? null : pages[Math.min(shownIndex, pages.length - 1)] ?? null
  const activePageId = page?._id ?? (isEnding ? pages[pages.length - 1]?._id ?? null : null)

  const goTo = useCallback((index: number) => {
    const from = shownRef.current
    if (busyRef.current || index === from) return
    setActiveIndex(index)

    const swap = () => {
      shownRef.current = index
      setShownIndex(index)
      setPhotoIdx(0)
      setExpanded(false)
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swap()
      return
    }

    busyRef.current = true
    setDir(index > from ? 1 : -1)
    setPhase('out')
    fxRef.current?.pageChanged(Math.abs(index - from))
    const t1 = window.setTimeout(() => {
      swap()
      setPhase('in')
      const t2 = window.setTimeout(() => {
        setPhase('idle')
        busyRef.current = false
      }, IN_MS)
      timersRef.current.push(t2)
    }, OUT_MS)
    timersRef.current.push(t1)
  }, [])

  const readPageIds = useReadProgressActive(bookId, page?._id ?? null)
  const readSet = useMemo(() => new Set(readPageIds), [readPageIds])

  // ── Background playlist ──────────────────────────────────────────────────────
  const playlistPages = useMemo(
    () => pages.map((p) => ({ _id: p._id, playlistTrackIndex: p.playlistTrackIndex ?? null })),
    [pages],
  )
  const playlist = useBackgroundPlaylist({
    playlistId: backgroundPlaylist?.playlistId ?? null,
    activePageId,
    pages: playlistPages,
  })
  const [showPlaylistIntro, setShowPlaylistIntro] = useState(() => Boolean(backgroundPlaylist))
  const [showExitConfirm, setShowExitConfirm] = useState(false)

  async function handleExit() {
    setShowExitConfirm(false)
    await signOut({ callbackUrl: '/login' })
  }

  // ── Derived display data ─────────────────────────────────────────────────────
  const { title, body } = useMemo(() => {
    if (!page) return { title: '', body: '' }
    return splitPageHeading(resolveSlots(page.content, viewerNickname, viewerMyNickname), shownIndex + 1)
  }, [page, shownIndex, viewerNickname, viewerMyNickname])
  const dateText = formatPageDate(page?.happenedAt)
  const photos = useMemo(() => (page?.type === 'carousel' ? page.mediaUrls : []), [page])
  const safePhotoIdx = Math.min(photoIdx, Math.max(photos.length - 1, 0))

  // Water gets darker the deeper the diver is; the ending floats back to the surface.
  const atEnd = activeIndex >= totalCount
  const rawDepth = !atEnd && totalCount > 1 ? activeIndex / (totalCount - 1) : 0
  const depth = 1 - Math.pow(1 - rawDepth, 1.6) // changes quickly at first, then settles
  // One slot per page plus one for the ending, so dots stay put while pages are still loading.
  const slotTop = (i: number) => `calc(10px + (100% - 20px) * ${i / Math.max(1, totalCount)})`
  const tc = phase === 'idle' ? '' : ` fd-${phase}-${dir > 0 ? 'up' : 'down'}`

  // ── Keyboard: ↑/↓ pages, ←/→ photos ──────────────────────────────────────────
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (galleryOpen || showExitConfirm || showPlaylistIntro) return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      const last = allLoaded ? pages.length : pages.length - 1
      if (e.key === 'ArrowDown') { e.preventDefault(); goTo(Math.min(activeIndex + 1, last)) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); goTo(Math.max(activeIndex - 1, 0)) }
      else if (photos.length > 1 && e.key === 'ArrowRight') setPhotoIdx((safePhotoIdx + 1) % photos.length)
      else if (photos.length > 1 && e.key === 'ArrowLeft') setPhotoIdx((safePhotoIdx - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [galleryOpen, showExitConfirm, showPlaylistIntro, allLoaded, pages.length, activeIndex, goTo, photos.length, safePhotoIdx])

  return (
    <div
      className={`fd-root ${notoSansTC.className}${ready ? ' is-ready' : ''}`}
      style={{ '--fd-depth': depth } as CSSProperties}
    >
      <SeaReef count={likes} fixed max={3} gap={[2500, 6000]} />
      <DivingFx handleRef={fxRef} targetRef={readerRef} rippleAllowed={page?.type !== 'video'} />

      {backgroundPlaylist && (
        <div
          style={{ position: 'fixed', left: -9999, top: -9999, width: 300, height: 300, pointerEvents: 'none' }}
          aria-hidden
        >
          <div id={playlist.containerId} />
        </div>
      )}

      <main ref={readerRef} className="fd-reader">
        <div className="fd-top">
          <button className="fd-brand" type="button" aria-label="離開這本書" onClick={() => setShowExitConfirm(true)}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="m15 4-8 8 8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{bookTitle}</span>
          </button>
          {backgroundPlaylist && (
            <button
              className="fd-music"
              type="button"
              onClick={playlist.toggle}
              disabled={!playlist.isReady}
              aria-pressed={playlist.isPlaying}
              aria-label={!playlist.isReady ? '背景音樂準備中' : playlist.isPlaying ? '暫停背景音樂' : '播放背景音樂'}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
              </svg>
            </button>
          )}
        </div>

        <div className="fd-grid">
          {!isEnding && (
            <header className={`fd-heading${tc}`}>
              <div>
                <h1>{title}</h1>
                <div className="fd-meta" aria-label="訓練資訊">
                  {dateText && (
                    <span className="fd-meta-item">
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M5 4v3m14-3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v13H4V7a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                      <time dateTime={page?.happenedAt ?? undefined}>{dateText}</time>
                    </span>
                  )}
                </div>
              </div>
              <div className="fd-counter" aria-label="目前頁數">
                <strong>{shownIndex + 1}</strong><span>/</span><span>{totalCount}</span>
              </div>
            </header>
          )}

          <nav className="fd-depth" aria-label="Book Pages">
            <svg className="fd-buoy" viewBox="0 0 48 48" fill="none" aria-hidden>
              <g stroke="#f2fbfc" strokeWidth="3" strokeLinecap="round" opacity=".9">
                <path d="M24 2.5v3M42.5 10.2l-2.1 2.1M45.5 24h-3M5.5 24h3M5.5 10.2l2.1 2.1M24 45.5v-3" />
              </g>
              <circle cx="24" cy="24" r="17" stroke="#f2fbfc" strokeWidth="7" />
              <circle cx="24" cy="24" r="17" stroke="#ff8a3d" strokeWidth="7" pathLength="100" strokeDasharray="12.5 12.5" strokeDashoffset="-6.25" />
              <circle cx="24" cy="24" r="13.4" fill="#032a38" />
              <path d="M15 21.5c2-2.4 4-2.4 6 0s4 2.4 6 0 4-2.4 6 0M16.5 27.5c1.8-2 3.6-2 5.4 0s3.6 2 5.4 0 3.6-2 5.4 0" stroke="#49d0da" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="fd-depth-line">
              {pages.map((p, i) => (
                <button
                  key={p._id}
                  type="button"
                  className="fd-dot"
                  style={{ top: slotTop(i) }}
                  data-read={readSet.has(p._id)}
                  aria-label={`前往第 ${i + 1} 頁`}
                  aria-current={i === activeIndex ? 'step' : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
              {allLoaded && pages.length > 0 && (
                <button
                  type="button"
                  className="fd-dot fd-dot-end"
                  style={{ top: slotTop(totalCount) }}
                  aria-label="前往結尾"
                  aria-current={activeIndex >= pages.length ? 'step' : undefined}
                  onClick={() => goTo(pages.length)}
                >
                  ★
                </button>
              )}
              <span className="fd-diver" style={{ top: slotTop(activeIndex) }} aria-hidden>
                {atEnd ? '★' : ''}
              </span>
            </div>
            <svg className="fd-weight" viewBox="0 0 28 32" aria-hidden>
              <circle cx="14" cy="5" r="3.6" fill="none" stroke="#b4cbd0" strokeWidth="2" />
              <path d="M7.5 11h13l4 18.5a1.5 1.5 0 0 1-1.5 1.8H5a1.5 1.5 0 0 1-1.5-1.8Z" fill="#9db6be" />
              <path d="M7.5 11h13l.9 4H6.6Z" fill="#c7d9de" />
              <path d="M9 22h10" stroke="#6f8d97" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </nav>

          {isEnding ? (
            <section className={`fd-ending${tc}`} aria-label="結尾">
              <BookCloseEnding
                bookId={bookId}
                hasLiked={hasLiked}
                likeCount={likeCount}
                onLikeChange={setLikes}
                isEditor={isEditor}
                editorLetter={editorLetter}
                creatorName={creatorName}
                canMessage={canMessage}
                initialMessage={initialMessage}
                messageCreatorName={messageCreatorName}
                messageEditorName={messageEditorName}
              />
              <div className="fd-ending-back">
                <Link className="fd-btn fd-btn-outline" href="/dashboard">回到書單</Link>
              </div>
            </section>
          ) : page ? (
            <>
              <section className={`fd-media${tc}`} aria-label="Page 媒體">
                <div className="fd-frame">
                  {photos.length > 0 ? (
                    <>
                      <FadePhoto key={photos[safePhotoIdx]} src={photos[safePhotoIdx]} onClick={() => setGalleryOpen(true)} />
                      <button
                        className="fd-fs"
                        type="button"
                        aria-label="全螢幕瀏覽照片"
                        onClick={() => setGalleryOpen(true)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </>
                  ) : page.type === 'audio' && page.mediaUrls[0] ? (
                    <div className="fd-av"><AudioPlayer url={page.mediaUrls[0]} durationSec={page.durationSec} /></div>
                  ) : page.type === 'video' && page.mediaUrls[0] ? (
                    <div className="fd-av">
                      <VideoPlayer url={page.mediaUrls[0]} transcodingStatus={page.transcodingStatus} tokenReady={tokenReady} />
                    </div>
                  ) : (
                    <span className="fd-frame-empty">這一頁沒有媒體</span>
                  )}
                </div>
                <div className="fd-dots" aria-label="照片選擇">
                  {photos.length > 1 &&
                    photos.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className="fd-cdot"
                        aria-label={`查看第 ${i + 1} 張照片`}
                        aria-current={i === safePhotoIdx}
                        onClick={() => setPhotoIdx(i)}
                      />
                    ))}
                </div>
              </section>

              <aside className={`fd-panel${expanded ? ' is-expanded' : ''}${tc}`} aria-label="閱讀內容">
                <span className="fd-handle" aria-hidden />
                <button
                  className="fd-drawer-toggle"
                  type="button"
                  aria-label={expanded ? '收起文字面板' : '展開文字面板'}
                  onClick={() => setExpanded((v) => !v)}
                />
                <div className="fd-tabs" role="tablist" aria-label="內容種類">
                  {/* Phase 1: only the activity record exists. Coach feedback joins here once Page gets a feedback field. */}
                  <button className="fd-tab" type="button" role="tab" aria-selected="true">活動紀錄</button>
                </div>
                <article className="fd-copy" aria-live="polite">
                  {body ? (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
                  ) : (
                    <p className="fd-copy-empty">這一頁沒有文字紀錄。</p>
                  )}
                </article>
                <button
                  className="fd-expand"
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((v) => !v)}
                >
                  <span>{expanded ? '收起全文' : '展開全文'}</span>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </aside>
            </>
          ) : null}
        </div>
      </main>

      {galleryOpen && photos.length > 0 && (
        <CinemaGallery urls={photos} initialIndex={safePhotoIdx} onClose={() => setGalleryOpen(false)} />
      )}

      {backgroundPlaylist && showPlaylistIntro && (
        <div className="fd-sheet-backdrop">
          <div className="fd-sheet" role="dialog" aria-modal="true" aria-label="背景音樂">
            <h2>這本書設定了背景音樂</h2>
            <p>點「開始播放」即可解鎖自動播放，播放前請留意目前的音量。</p>
            <div className="fd-sheet-actions">
              <button
                className="fd-btn fd-btn-primary"
                type="button"
                disabled={!playlist.isReady}
                onClick={() => { setShowPlaylistIntro(false); playlist.play() }}
              >
                {!playlist.isReady && <span className="fd-spin" aria-hidden />}
                {playlist.isReady ? '開始播放' : '準備中…'}
              </button>
              <button className="fd-btn fd-btn-ghost" type="button" onClick={() => setShowPlaylistIntro(false)}>
                先不用，稍後再開
              </button>
            </div>
          </div>
        </div>
      )}

      {showExitConfirm && (
        <div className="fd-sheet-backdrop" onClick={() => setShowExitConfirm(false)}>
          <div className="fd-sheet" role="dialog" aria-modal="true" aria-label="離開這本書" onClick={(e) => e.stopPropagation()}>
            <h2>離開這本書</h2>
            <p>回到書單，或登出帳號。</p>
            <div className="fd-sheet-actions">
              <Link className="fd-btn fd-btn-primary" href="/dashboard">回到書單</Link>
              <button className="fd-btn fd-btn-outline" type="button" onClick={handleExit}>登出</button>
              <button className="fd-btn fd-btn-ghost" type="button" onClick={() => setShowExitConfirm(false)}>取消</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
