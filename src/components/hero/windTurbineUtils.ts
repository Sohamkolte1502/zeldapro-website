export type WindTurbineSpec = {
  centerX: number
  hubY: number
  base: number
  bladeSpan: number
  introClass: string
  flowClass: string
  hideMobile?: boolean
}

/** Same left / middle / right slots as the previous hero towers. */
export const HERO_WIND_TURBINES: WindTurbineSpec[] = [
  {
    centerX: 748,
    hubY: 648,
    base: 726,
    bladeSpan: 34,
    introClass: 'hn-hero-intro-tower--b',
    flowClass: 'hn-hero-flow-line--b',
    hideMobile: true,
  },
  {
    centerX: 1000,
    hubY: 598,
    base: 720,
    bladeSpan: 46,
    introClass: 'hn-hero-intro-tower--a',
    flowClass: 'hn-hero-flow-line--a',
  },
  {
    centerX: 1240,
    hubY: 628,
    base: 726,
    bladeSpan: 38,
    introClass: 'hn-hero-intro-tower--c',
    flowClass: 'hn-hero-flow-line--c',
  },
]

export function turbineHub(tower: WindTurbineSpec): { x: number; y: number } {
  return { x: tower.centerX, y: tower.hubY }
}