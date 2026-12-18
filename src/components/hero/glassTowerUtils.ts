const SX = 1440 / 680
const SY = 900 / 400

export function scaleX(n: number): number {
  return n * SX
}

export function scaleY(n: number): number {
  return n * SY
}

/** Seeded window styling — stable across SSR and client. */
export function windowStyle(towerIndex: number, row: number, col: number) {
  const h = (towerIndex * 7919 + row * 997 + col * 1013) % 100
  let fill = '#2A3F8F'
  if (h < 68) fill = '#E3EAF7'
  else if (h < 82) fill = '#FFD166'
  const flicker = h % 10 === 0
  return { fill, flicker, delay: (h % 17) * 0.23 }
}

export type GlassTowerSpec = {
  centerX: number
  top: number
  base: number
  width: number
  steppedCap: boolean
  introClass: string
  beaconClass: string
  hideMobile?: boolean
  towerIndex: number
}

export const HERO_GLASS_TOWERS: GlassTowerSpec[] = [
  {
    towerIndex: 0,
    centerX: 748,
    top: 668,
    base: 726,
    width: scaleX(20),
    steppedCap: false,
    introClass: 'hn-hero-intro-tower--b',
    beaconClass: 'hn-hero-beacon--1',
    hideMobile: true,
  },
  {
    towerIndex: 1,
    centerX: 1000,
    top: 632,
    base: 720,
    width: scaleX(26),
    steppedCap: true,
    introClass: 'hn-hero-intro-tower--a',
    beaconClass: 'hn-hero-beacon--2',
  },
  {
    towerIndex: 2,
    centerX: 1240,
    top: 658,
    base: 726,
    width: scaleX(20),
    steppedCap: false,
    introClass: 'hn-hero-intro-tower--c',
    beaconClass: 'hn-hero-beacon--3',
  },
]

export function beaconAnchor(tower: GlassTowerSpec): { x: number; y: number } {
  const capH = tower.steppedCap ? scaleY(14) : 0
  const roofY = tower.top - capH
  return { x: tower.centerX, y: roofY - scaleY(11) }
}