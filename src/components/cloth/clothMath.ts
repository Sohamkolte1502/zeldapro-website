export type PointerStore = { x: number; y: number; strength: number }

export const BUMP_AMPLITUDE = 0.05
export const BUMP_SIGMA = 0.9

/** Gaussian lift around the pointer (mirrored in linen vertex shader). */
export function pointerBump(
  x: number,
  y: number,
  px: number,
  py: number,
  strength: number,
): number {
  const dx = x - px
  const dy = y - py
  const sigmaSq = BUMP_SIGMA * BUMP_SIGMA
  return BUMP_AMPLITUDE * strength * Math.exp(-(dx * dx + dy * dy) / (2 * sigmaSq))
}