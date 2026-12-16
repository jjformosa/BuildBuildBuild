// Background sea creatures: species data and the "how many kinds may appear" rule.

export const SEA_KEYS = [
  'turtle', 'clown', 'shark', 'manta', 'whale', 'calf', 'dolphin', 'whaleshark', 'tropical', 'jelly',
] as const

export type SeaKey = (typeof SEA_KEYS)[number]

type SpeciesDef = {
  name: string
  /** Tight viewBox of the c-<key> symbol. */
  vb: string
  /** Width in px on a ~900px wide screen. */
  w: number
  /** Swim speed in px/s on a ~900px wide screen. */
  speed: number
  /** [amplitude px, period ms, rotation deg] */
  bob: [number, number, number]
  /** [min scaleY, period ms] — wing beat. */
  flap?: [number, number]
}

const WHALE_VB = '2 27 396 165'

const DEFS: Record<SeaKey, SpeciesDef> = {
  turtle:     { name: '海龜',   vb: '5 1 156 109',     w: 110, speed: 26, bob: [6, 5200, 2] },
  clown:      { name: '小丑魚', vb: '0 1 96 63',       w: 52,  speed: 36, bob: [5, 1800, 4] },
  shark:      { name: '鯊魚',   vb: '1 -3 236 96',     w: 200, speed: 62, bob: [5, 4200, 1.5] },
  manta:      { name: '魟魚',   vb: '-12 -18 200 168', w: 170, speed: 36, bob: [9, 5200, 2], flap: [0.82, 2600] },
  whale:      { name: '大翅鯨', vb: WHALE_VB,          w: 360, speed: 30, bob: [10, 7000, 1.5] },
  calf:       { name: '小鯨魚', vb: WHALE_VB,          w: 150, speed: 30, bob: [6, 5200, 2] },
  dolphin:    { name: '海豚',   vb: '0 -1 189 89',     w: 150, speed: 92, bob: [16, 1900, 5] },
  whaleshark: { name: '鯨鯊',   vb: '3 0 295 116',     w: 280, speed: 34, bob: [7, 6000, 1] },
  tropical:   { name: '熱帶魚', vb: '0 7 83 65',       w: 56,  speed: 44, bob: [6, 1500, 4] },
  jelly:      { name: '水母',   vb: '3 4 94 134',      w: 70,  speed: 18, bob: [16, 3200, 5] },
}

export type Species = SpeciesDef & { ar: number }

export const SEA_SPECIES = Object.fromEntries(
  SEA_KEYS.map((k) => {
    const [, , w, h] = DEFS[k].vb.split(' ').map(Number)
    return [k, { ...DEFS[k], ar: h / w }]
  }),
) as Record<SeaKey, Species>

export function shuffle<T>(items: readonly T[]): T[] {
  const r = [...items]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

/**
 * The first `likes` species of a pre-shuffled order may appear (max 10).
 * The calf only ever swims beside an adult, so a calf without a whale becomes the whale.
 */
export function poolFor(order: readonly SeaKey[], likes: number): SeaKey[] {
  const pool = order.slice(0, Math.max(0, Math.min(likes, SEA_KEYS.length)))
  const calf = pool.indexOf('calf')
  if (calf >= 0 && !pool.includes('whale')) pool[calf] = 'whale'
  return pool
}
