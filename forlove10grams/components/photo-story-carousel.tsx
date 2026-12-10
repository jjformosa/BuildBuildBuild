'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { CinemaGallery } from '@/components/cinema-gallery'
import styles from './photo-story-carousel.module.css'

const AUTOPLAY_MS = 6000

type Props = {
  urls: string[]
  active: boolean
  requestedPhoto?: { index: number; nonce: number }
}

export function PhotoStoryCarousel({ urls, active, requestedPhoto }: Props) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [cycle, setCycle] = useState(0)
  const [visible, setVisible] = useState(true)
  const [inView, setInView] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([])
  const count = urls.length

  const show = useCallback((target: number) => {
    if (count < 1) return
    setIndex(((target % count) + count) % count)
    setCycle((value) => value + 1)
  }, [count])

  useEffect(() => {
    if (!requestedPhoto || requestedPhoto.index < 0 || requestedPhoto.index >= count) return
    const frame = requestAnimationFrame(() => show(requestedPhoto.index))
    return () => cancelAnimationFrame(frame)
  }, [requestedPhoto, count, show])

  useEffect(() => {
    const syncVisibility = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => document.removeEventListener('visibilitychange', syncVisibility)
  }, [])

  useEffect(() => {
    const frame = frameRef.current
    const root = document.getElementById('read-scroll-container')
    if (!frame || !root) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { root, threshold: .25 })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  const advancing = active && inView && playing && visible && !galleryOpen && count > 1
  useEffect(() => {
    if (!advancing) return
    const timer = window.setTimeout(() => show(index + 1), AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [advancing, index, cycle, show])

  useEffect(() => {
    const rail = thumbsRef.current
    const thumb = thumbnailRefs.current[index]
    if (!rail || !thumb) return
    rail.scrollTo({ left: thumb.offsetLeft - rail.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2, behavior: 'smooth' })
  }, [index])

  if (count === 0) return null

  function handleTouchEnd(event: React.TouchEvent) {
    if (!touchStart.current) return
    const dx = event.changedTouches[0].clientX - touchStart.current.x
    const dy = event.changedTouches[0].clientY - touchStart.current.y
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.3) show(index + (dx < 0 ? 1 : -1))
    touchStart.current = null
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.mediaTop}>
        <span className={styles.mediaKicker}>Photographs / 照片</span>
        <span className={styles.mediaCount} aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
      </div>
      <div ref={frameRef} className={styles.frame}
        onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }}
        onTouchEnd={handleTouchEnd}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={urls[index]} src={urls[index]} alt={`本章第 ${index + 1} 張照片`} className={styles.photo} />
        <button type="button" className={styles.expand} onClick={() => setGalleryOpen(true)} aria-label="全螢幕檢視照片">↗ 看原圖</button>
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => show(index - 1)} disabled={count < 2} aria-label="上一張照片">‹</button>
        <button type="button" className={styles.arrow} onClick={() => show(index + 1)} disabled={count < 2} aria-label="下一張照片">›</button>
        <div className={styles.track} aria-hidden="true">
          {advancing && <div key={`${index}-${cycle}`} className={styles.trackFill} />}
        </div>
        <button type="button" className={styles.play} onClick={() => { setPlaying((value) => !value); setCycle((value) => value + 1) }} disabled={count < 2} aria-label={playing ? '暫停自動播放' : '開始自動播放'}>{playing ? 'Ⅱ 暫停' : '▷ 播放'}</button>
      </div>
      {count > 1 && (
        <div ref={thumbsRef} className={styles.thumbs} aria-label="照片縮圖">
          {urls.map((url, photoIndex) => (
            <button key={`${url}-${photoIndex}`} ref={(el) => { thumbnailRefs.current[photoIndex] = el }} type="button"
              className={`${styles.thumb} ${photoIndex === index ? styles.selected : ''}`}
              onClick={() => show(photoIndex)} aria-label={`第 ${photoIndex + 1} 張照片`} aria-current={photoIndex === index ? 'true' : undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      {galleryOpen && <CinemaGallery urls={urls} initialIndex={index} onClose={() => setGalleryOpen(false)} />}
    </div>
  )
}
