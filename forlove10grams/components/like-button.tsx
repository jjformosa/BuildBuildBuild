'use client'

import { useState } from 'react'
import './diving-like.css'

// Order in which fin pairs appear around the buoy (degrees clockwise from the top).
const FIN_ANGLES = [45, 315, 135, 225]
const MAX_FINS = FIN_ANGLES.length

const BLADE = (
  <>
    <path d="M-3.5 2L-9 -26Q0 -40 9 -26L3.5 2Z" fill="#2b9da9" stroke="#8ff0f6" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M0 0V-30" stroke="#8ff0f6" strokeWidth="1.2" opacity=".7" />
  </>
)

export function LikeButton({
  bookId,
  initialHasLiked,
  initialLikeCount,
  onCountChange,
}: {
  bookId: string
  initialHasLiked: boolean
  initialLikeCount: number
  /** Called with the latest total whenever it changes (optimistic and confirmed). */
  onCountChange?: (count: number) => void
}) {
  const [liked, setLiked] = useState(initialHasLiked)
  const [likeCount, setLikeCount] = useState(initialLikeCount)
  const [pending, setPending] = useState(false)

  const apply = (nextLiked: boolean, nextCount: number) => {
    setLiked(nextLiked)
    setLikeCount(nextCount)
    onCountChange?.(nextCount)
  }

  const toggle = async () => {
    if (pending) return
    const prevLiked = liked
    const prevCount = likeCount
    const next = !liked
    apply(next, Math.max(0, likeCount + (next ? 1 : -1)))
    setPending(true)
    try {
      const res = await fetch(`/api/books/${bookId}/like`, { method: 'POST' })
      if (!res.ok) throw new Error('failed')
      const data: { liked: boolean; likeCount: number } = await res.json()
      apply(data.liked, data.likeCount)
    } catch {
      apply(prevLiked, prevCount)
    } finally {
      setPending(false)
    }
  }

  const capped = likeCount >= 10
  const others = likeCount - (liked ? 1 : 0)
  const sub = liked
    ? others > 0 ? `你和另外 ${others} 位想再下水` : '你是第一位潛伴'
    : likeCount > 0 ? `已有 ${likeCount} 位想一起下水` : '還沒有人，你當第一位'

  return (
    <button type="button" onClick={toggle} disabled={pending} aria-pressed={liked} className="dlk">
      <svg viewBox="0 0 240 240" aria-hidden>
        <g className="dlk-bob">
          <path d="M120 178Q110 202 120 228" fill="none" stroke="#7fa0aa" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="120" cy="230" r="4" fill="#7fa0aa" />
          {FIN_ANGLES.map((angle, i) => (
            <g key={angle} transform={`rotate(${angle} 120 120) translate(120 ${120 - 63})`}>
              <g className={`dlk-fin${i < Math.min(likeCount, MAX_FINS) ? ' is-on' : ''}`}>
                <g transform="translate(-9 0) rotate(-7)">{BLADE}</g>
                <g transform="translate(9 0) rotate(7)">{BLADE}</g>
              </g>
            </g>
          ))}
          <circle cx="120" cy="120" r="56" fill="none" stroke="#f2fbfc" strokeWidth="18" />
          <circle
            cx="120" cy="120" r="56" fill="none" stroke="#ff8a3d" strokeWidth="18"
            pathLength={100} strokeDasharray="12.5 12.5" strokeDashoffset={-6.25}
          />
          <circle cx="120" cy="120" r="47" fill="#032a38" />
          <text x="120" y="132" textAnchor="middle" fill="#f2fbfc" fontSize={capped ? 32 : 40} fontWeight={800}>
            {capped ? '10+' : likeCount}
          </text>
          <text x="120" y="152" textAnchor="middle" fill="#a8bdc4" fontSize="11" letterSpacing="2">
            位潛伴
          </text>
        </g>
      </svg>
      <strong>下一次，陪我潛行嗎</strong>
      <small>{sub}</small>
    </button>
  )
}
