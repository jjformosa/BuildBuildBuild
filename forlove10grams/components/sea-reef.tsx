'use client'

import { useEffect, useRef } from 'react'
import { SEA_DEFS_HTML } from '@/components/sea-creatures-defs'
import { SEA_KEYS, SEA_SPECIES, poolFor, shuffle, type SeaKey } from '@/lib/sea-creatures'
import './sea-reef.css'

const DEFAULT_GAP: [number, number] = [1800, 4500]
const rand = (a: number, b: number) => a + Math.random() * (b - a)

type Props = {
  /** Up to this many kinds of creature may appear (capped at 10). 0 = empty water. */
  count: number
  /** Cover the viewport (reader) instead of the nearest positioned parent (login). */
  fixed?: boolean
  /** Min/max ms between spawns. */
  gap?: [number, number]
  /** Most creatures on screen at once. */
  max?: number
}

/**
 * Renders at most one per page: the symbol ids (c-*, o-*) are global.
 * Which kinds appear is shuffled once per mount, so more likes only ever add kinds.
 */
export function SeaReef({ count, fixed = false, gap = DEFAULT_GAP, max = 4 }: Props) {
  const [gapMin, gapMax] = gap
  const layerRef = useRef<HTMLDivElement>(null)
  const orderRef = useRef<SeaKey[] | null>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer || count <= 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    orderRef.current ??= shuffle(SEA_KEYS)
    const pool = poolFor(orderRef.current, count)
    const maxOnScreen = window.matchMedia('(pointer: coarse)').matches ? Math.min(max, 3) : max
    const active = new Set<SeaKey>()
    let timer = 0

    function launch(
      key: SeaKey,
      g: { w: number; top: number; dir: 1 | -1; from: number; to: number; dur: number; op: number; blur: number; start?: number },
    ) {
      const s = SEA_SPECIES[key]
      const box = document.createElement('div')
      box.className = 'sr-crit'
      box.style.cssText = `top:${g.top}px;width:${g.w}px;opacity:${g.op};filter:blur(${g.blur}px)`
      box.innerHTML =
        `<div class="sr-flip" style="transform:scaleX(${g.dir})"><div class="sr-bob">` +
        `<svg viewBox="${s.vb}"><use href="#c-${key}"/></svg></div></div>`
      layer!.append(box)
      const move = box.animate(
        [{ transform: `translateX(${g.from}px)` }, { transform: `translateX(${g.to}px)` }],
        { duration: g.dur, easing: 'linear', fill: 'forwards' },
      )
      if (g.start) move.currentTime = g.start * g.dur
      box.querySelector('.sr-bob')!.animate(
        [
          { transform: `translateY(${-s.bob[0]}px) rotate(${-s.bob[2]}deg)` },
          { transform: `translateY(${s.bob[0]}px) rotate(${s.bob[2]}deg)` },
        ],
        { duration: s.bob[1], direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' },
      )
      if (s.flap) {
        box.querySelector('svg')!.animate(
          [{ transform: 'scaleY(1)' }, { transform: `scaleY(${s.flap[0]})` }],
          { duration: s.flap[1], direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' },
        )
      }
      move.onfinish = () => {
        box.remove()
        active.delete(key)
      }
      active.add(key)
    }

    function spawn(start?: number) {
      const choices = pool.filter((k) => k !== 'calf' && !active.has(k))
      if (!choices.length || active.size >= maxOnScreen) return
      const key = choices[Math.floor(Math.random() * choices.length)]
      const W = layer!.clientWidth
      const H = layer!.clientHeight
      if (!W || !H) return
      const k = Math.min(1.1, Math.max(0.4, W / 900))
      const s = SEA_SPECIES[key]
      const w = s.w * k * rand(0.88, 1.12)
      const h = w * s.ar
      const dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1
      const far = Math.random() < 0.45
      const g = {
        w, dir, start,
        top: rand(H * 0.08, Math.max(H * 0.08 + 1, H * 0.86 - h)),
        from: dir > 0 ? -w : W,
        to: dir > 0 ? W : -w,
        dur: ((W + w) / (s.speed * k)) * 1000,
        op: far ? rand(0.22, 0.32) : rand(0.4, 0.55),
        blur: far ? 1.2 : 0,
      }
      launch(key, g)
      // The calf only ever swims beside an adult that is on screen.
      if (key === 'whale' && pool.includes('calf') && Math.random() < 0.85) {
        const c = SEA_SPECIES.calf
        const cw = c.w * k
        const ch = cw * c.ar
        const off = (dir > 0 ? 0 : w) + dir * 0.3 * w - cw / 2
        launch('calf', { ...g, w: cw, top: Math.min(H - ch - 4, g.top + h * 0.7), from: g.from + off, to: g.to + off })
      }
    }

    function loop() {
      timer = window.setTimeout(() => {
        if (!document.hidden) spawn()
        loop()
      }, rand(gapMin, gapMax))
    }

    spawn(rand(0.1, 0.6))
    spawn(rand(0.1, 0.6))
    loop()

    return () => {
      window.clearTimeout(timer)
      layer.replaceChildren()
      active.clear()
    }
  }, [count, gapMin, gapMax, max])

  return (
    <>
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' }}
        aria-hidden
        focusable="false"
        dangerouslySetInnerHTML={{ __html: SEA_DEFS_HTML }}
      />
      <div ref={layerRef} className={`sr-layer${fixed ? ' is-fixed' : ''}`} aria-hidden />
    </>
  )
}
