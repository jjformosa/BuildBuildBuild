'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import remarkGfm from 'remark-gfm'
import { PhotoStoryCarousel } from '@/components/photo-story-carousel'
import { VideoPlayer } from '@/components/video-player'
import { AudioPlayer } from '@/components/audio-player'
import { chapterTitle } from '@/lib/chapter-title'
import type { ReadPageData } from '@/components/read-page-client'
import styles from './read-story-chapter.module.css'

const ReactMarkdown = dynamic(() => import('react-markdown'), { ssr: false, loading: () => null })

type Props = {
  page: ReadPageData
  chapterNumber: number
  totalCount: number
  content: string
  active: boolean
  tokenReady: boolean
  nextTitle?: string
  /** Next chapter exists but its content has not been fetched yet. */
  nextPending?: boolean
  onNext?: () => void
}

function linkedContent(content: string, photoCount: number): string {
  return content.replace(/\[\[photo:(\d+)\|([^\]]+)\]\]/g, (_match, ordinal: string, label: string) => {
    const number = Number(ordinal)
    return number >= 1 && number <= photoCount ? `[${label}](#photo-${number})` : label
  })
}

export function ReadStoryChapter({ page, chapterNumber, totalCount, content, active, tokenReady, nextTitle, nextPending, onNext }: Props) {
  const [requestedPhoto, setRequestedPhoto] = useState<{ index: number; nonce: number }>()
  const hasMedia = page.mediaUrls.length > 0
  const hasPhotos = page.type === 'carousel' && hasMedia
  const heading = chapterTitle(content, chapterNumber)
  const markdown = linkedContent(content.replace(/^#{1,3}\s+.+(?:\r?\n|$)/, ''), hasPhotos ? page.mediaUrls.length : 0)

  return (
    <div className={styles.chapterBlock}>
      <article id={page._id} className={styles.article}>
        <header className={styles.masthead} data-chapter-read>
          <div>
            <p className={styles.eyebrow}>Chapter {String(chapterNumber).padStart(2, '0')}</p>
            <h2 className={styles.title}>{heading}</h2>
            <p className={styles.sub}>{page.type === 'video' ? 'VIDEO / 影片' : page.type === 'audio' ? 'AUDIO / 聲音' : hasPhotos ? 'PHOTOGRAPHS / 照片' : 'JOURNAL / 文字'}</p>
          </div>
          <span className={styles.folio}>{String(chapterNumber).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}</span>
        </header>

        <div className={`${styles.chapter} ${hasMedia ? '' : styles.textOnly}`}>
          {hasMedia && (
            <div className={styles.mediaWrap}>
              {hasPhotos ? (
                <PhotoStoryCarousel urls={page.mediaUrls} active={active} requestedPhoto={requestedPhoto} />
              ) : page.type === 'audio' ? (
                <AudioPlayer url={page.mediaUrls[0]} durationSec={page.durationSec} />
              ) : (
                <VideoPlayer url={page.mediaUrls[0]} transcodingStatus={page.transcodingStatus} tokenReady={tokenReady} />
              )}
            </div>
          )}

          <div className={styles.essay}>
            {markdown && (
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
                a: ({ href, children }) => {
                  const photoNumber = href?.match(/^#photo-(\d+)$/)?.[1]
                  if (photoNumber && hasPhotos && Number(photoNumber) <= page.mediaUrls.length) {
                    return <button type="button" className={styles.jump} onClick={() => setRequestedPhoto((previous) => ({ index: Number(photoNumber) - 1, nonce: (previous?.nonce ?? 0) + 1 }))} aria-label={`顯示第 ${photoNumber} 張照片`}>{children}</button>
                  }
                  if (photoNumber) return <span>{children}</span>
                  return <a href={href}>{children}</a>
                },
              }}>{markdown}</ReactMarkdown>
            )}
            <div className={styles.ending} data-chapter-end>END OF CHAPTER　·　{String(chapterNumber).padStart(2, '0')}</div>
          </div>
        </div>
      </article>

      {onNext && (
        <button type="button" className={styles.next} onClick={onNext} aria-label={nextPending ? '載入下一章' : `閱讀下一章${nextTitle ? `：${nextTitle}` : ''}`}>
          <span className={styles.nextLabel}>CONTINUE READING / 下一章</span>
          {nextPending ? (
            <span className={`${styles.nextTitle} ${styles.nextPending}`} role="status">
              還有喔！謝謝你的耐心等待
              <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
            </span>
          ) : (
            <span className={styles.nextTitle}>{nextTitle || `第 ${chapterNumber + 1} 章`} <span aria-hidden="true">↗</span></span>
          )}
        </button>
      )}
    </div>
  )
}
