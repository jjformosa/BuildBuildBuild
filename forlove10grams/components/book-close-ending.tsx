'use client'

import { LikeButton } from '@/components/like-button'
import { HandoverLetter } from '@/components/handover-letter'
import { MessageComposer } from '@/components/message-composer'

export function BookCloseEnding({
  bookId,
  hasLiked,
  likeCount,
  isEditor,
  editorLetter,
  creatorName,
  canMessage,
  initialMessage,
  messageCreatorName,
  messageEditorName,
  onLikeChange,
}: {
  bookId: string
  hasLiked: boolean
  likeCount: number
  isEditor?: boolean
  editorLetter?: string | null
  creatorName?: string | null
  canMessage?: boolean
  initialMessage?: string | null
  messageCreatorName?: string
  messageEditorName?: string | null
  /** Latest like total, e.g. so the reader background can follow it. */
  onLikeChange?: (count: number) => void
}) {
  return (
    <div className="relative mt-6 flex min-h-[clamp(430px,62vh,600px)] items-center justify-center overflow-hidden rounded-2xl">
      <div
        className="relative z-[1] w-full max-w-md px-4 text-center motion-safe:animate-fade-up"
      >
        <div className="mb-3.5 text-[11px] tracking-[0.4em] text-gold">· · ·</div>
        <p className="mb-8 italic text-sm leading-relaxed text-muted-foreground">
          故事說到這裡，先闔上這一頁。
        </p>

        <div className="flex justify-center">
          <LikeButton
            bookId={bookId}
            initialHasLiked={hasLiked}
            initialLikeCount={likeCount}
            onCountChange={onLikeChange}
          />
        </div>

        {canMessage && messageCreatorName && (
          <MessageComposer
            bookId={bookId}
            initialMessage={initialMessage ?? null}
            creatorName={messageCreatorName}
            editorName={messageEditorName ?? null}
          />
        )}

        {isEditor && editorLetter && creatorName && (
          <HandoverLetter
            isEditor={isEditor}
            editorLetter={editorLetter}
            creatorName={creatorName}
            bookId={bookId}
          />
        )}
      </div>
    </div>
  )
}
