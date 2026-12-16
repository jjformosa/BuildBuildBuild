'use client'

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref, type RefObject } from 'react'

/**
 * Ambient "underwater" effects for the freediving reader:
 *  - regulator-style bubble stream on page change
 *  - water ripple (displacement + blur) now and then, with a caustics web fading in over it
 * Page changes only emit bubbles; the ripple is ambient. Everything is skipped for `prefers-reduced-motion`.
 */

export type DivingFxHandle = {
  /** Call when the reader starts moving to another page; `distance` = pages travelled. */
  pageChanged: (distance: number) => void
}

type Props = {
  handleRef: Ref<DivingFxHandle>
  /** Element that gets distorted by the ripple (the reader content). */
  targetRef: RefObject<HTMLElement | null>
  /** Turn the ripple off while e.g. a video is on screen. */
  rippleAllowed: boolean
}

const FILTER_ID = 'fd-water'
const CAUSTICS_FILTER_ID = 'fd-caustics-fx'
// Narrow triangular band around the noise mid-value → thin, sparse light lines.
const RIDGE_TABLE = Array.from({ length: 121 }, (_, i) => (i === 60 ? 1 : i === 59 || i === 61 ? 0.3 : 0)).join(' ')
const CAUSTICS_MAX_OPACITY = 0.3
const MAX_BUBBLES = 260

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const lightweight = () => window.matchMedia('(pointer: coarse)').matches

// ── Bubbles: a stream rising from the bottom centre of the screen ──────────────────
function emitBubbles(container: HTMLElement, total: number, duration: number) {
  const W = window.innerWidth
  const H = window.innerHeight
  for (let k = 0; k < total; k++) {
    const delay = duration * Math.pow(Math.random(), 1.5) // dense at first, thinning out
    window.setTimeout(() => {
      if (!container.isConnected || container.childElementCount > MAX_BUBBLES) return
      const size = 3 + Math.pow(Math.random(), 2.6) * 19 // mostly tiny, the odd big one
      const x0 = W / 2 + (Math.random() + Math.random() - 1) * 26
      const el = document.createElement('span')
      el.className = 'fd-bubble'
      el.style.cssText = `width:${size}px;height:${size}px;left:${x0 - size / 2}px;top:${H + 6}px`
      container.append(el)

      const rise = H * (0.62 + Math.random() * 0.5)
      const dur = 3300 - size * 55 + Math.random() * 1100 // bigger bubbles rise faster
      const amp = 6 + Math.random() * 26 + size * 0.8
      const freq = 1.4 + Math.random() * 1.8
      const phase = Math.random() * 6.28
      const drift = (Math.random() - 0.5) * 90
      const frames: Keyframe[] = []
      for (let i = 0; i <= 12; i++) {
        const t = i / 12
        const x = Math.sin(t * freq * 6.28 + phase) * amp * (0.25 + t) + drift * t
        frames.push({
          offset: t,
          transform: `translate(${x}px,${-rise * t}px) scale(${0.6 + t * 0.55})`,
          opacity: t < 0.06 ? (t / 0.06) * 0.95 : t > 0.72 ? Math.max(0, (1 - t) / 0.28) * 0.9 : 0.9,
        })
      }
      el.animate(frames, { duration: dur, easing: 'cubic-bezier(.3,.1,.7,.9)' }).onfinish = () => el.remove()
    }, delay)
  }
}

// ── Ripple: SVG displacement filter + a little blur, swelling and fading ───────────
function runRipple(
  target: HTMLElement,
  turb: SVGFETurbulenceElement,
  disp: SVGFEDisplacementMapElement,
  caustics: HTMLElement | null,
  strength: number,
  duration: number,
  done: () => void,
) {
  const t0 = performance.now()
  const frame = (now: number) => {
    const t = Math.min(1, (now - t0) / duration)
    const env = Math.pow(Math.sin(Math.PI * t), 1.6)
    disp.setAttribute('scale', (30 * strength * env).toFixed(2))
    turb.setAttribute(
      'baseFrequency',
      `${(0.007 + 0.004 * Math.sin(t * 9)).toFixed(4)} ${(0.02 + 0.012 * Math.cos(t * 7)).toFixed(4)}`,
    )
    target.style.filter = `url(#${FILTER_ID}) blur(${(2.4 * strength * env).toFixed(2)}px)`
    if (caustics) {
      // caustics appear slightly before the distortion peaks and linger a little after
      caustics.style.display = 'block'
      caustics.style.opacity = (CAUSTICS_MAX_OPACITY * Math.min(1, env * 1.4)).toFixed(3)
    }
    if (t < 1) requestAnimationFrame(frame)
    else {
      target.style.filter = ''
      if (caustics) {
        caustics.style.display = 'none'
        caustics.style.opacity = '0'
      }
      done()
    }
  }
  requestAnimationFrame(frame)
}

export function DivingFx({ handleRef, targetRef, rippleAllowed }: Props) {
  const causticsRef = useRef<HTMLDivElement>(null)
  const bubblesRef = useRef<HTMLDivElement>(null)
  const turbRef = useRef<SVGFETurbulenceElement>(null)
  const dispRef = useRef<SVGFEDisplacementMapElement>(null)
  const ripplingRef = useRef(false)
  const liveRef = useRef({ rippleAllowed })

  useEffect(() => {
    liveRef.current = { rippleAllowed }
  }, [rippleAllowed])

  const triggerRipple = useCallback((strength: number, duration: number) => {
    const target = targetRef.current
    const turb = turbRef.current
    const disp = dispRef.current
    if (!target || !turb || !disp) return
    if (ripplingRef.current || !liveRef.current.rippleAllowed || reducedMotion()) return
    ripplingRef.current = true
    const s = lightweight() ? strength * 0.6 : strength
    // Caustics need a full-screen noise filter, which is too heavy for phones: ripple only there.
    const caustics = lightweight() ? null : causticsRef.current
    runRipple(target, turb, disp, caustics, s, duration, () => {
      ripplingRef.current = false
    })
  }, [targetRef])

  useImperativeHandle(
    handleRef,
    () => ({
      pageChanged(distance: number) {
        if (reducedMotion()) return // bubbles only; no ripple on page change
        const container = bubblesRef.current
        if (container) {
          const far = distance > 1
          const base = far ? 170 : 105
          emitBubbles(container, Math.round(lightweight() ? base * 0.55 : base), far ? 2000 : 1500)
        }
      },
    }),
    [],
  )

  // Random ambient ripples, paused while the tab is hidden.
  useEffect(() => {
    if (reducedMotion()) return
    let id = 0
    const schedule = () => {
      id = window.setTimeout(() => {
        if (!document.hidden) triggerRipple(1, 1900)
        schedule()
      }, 9000 + Math.random() * 7000)
    }
    schedule()
    return () => window.clearTimeout(id)
  }, [triggerRipple])

  return (
    <>
      <div ref={causticsRef} className="fd-caustics" aria-hidden />
      <div ref={bubblesRef} className="fd-bubbles" aria-hidden />
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
        <filter id={CAUSTICS_FILTER_ID} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.0055 0.0075" numOctaves="1" seed="7" result="n">
            <animate
              attributeName="baseFrequency"
              dur="11s"
              repeatCount="indefinite"
              values="0.0055 0.0075;0.0068 0.0058;0.0050 0.0082;0.0055 0.0075"
            />
          </feTurbulence>
          <feComponentTransfer in="n" result="ridge">
            <feFuncR type="table" tableValues={RIDGE_TABLE} />
          </feComponentTransfer>
          <feColorMatrix
            in="ridge"
            type="matrix"
            values="0 0 0 0 0.88  0 0 0 0 1  0 0 0 0 1  3.2 0 0 0 0"
            result="lines"
          />
          <feGaussianBlur in="lines" stdDeviation="1.1" />
        </filter>
        <filter id={FILTER_ID} x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence ref={turbRef} type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </>
  )
}
