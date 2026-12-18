import { lenisConfig } from './motionConfig'

export const interactionConfig = {
  /** Same band as Lenis — pointer/hover flourishes on desktop only */
  desktopQuery: lenisConfig.desktopQuery,
  cursor: {
    size: 36,
    hoverScale: 1.65,
    pressScale: 0.85,
    smooth: 0.18,
  },
  magnetic: {
    strength: 0.32,
    returnDuration: 0.65,
  },
  tilt: {
    maxDeg: 7,
    smooth: 0.45,
  },
} as const