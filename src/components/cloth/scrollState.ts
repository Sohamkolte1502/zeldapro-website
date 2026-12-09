/** Mutable scroll-driven progress for /home-v5 journey (0–1). */
export const scrollState = { cut: 0, story: 0, journey: 0 }

/** Master journey progress where 3D THE CUT completes (before story beat 1). */
export const CUT_JOURNEY_END = 0.17

/** Story overlay begins after the cut hold on clean linen. */
export const STORY_JOURNEY_START = 0.18

/** 3D logo “THE CUT” uses cut ∈ [0, 0.5]; pieces tour uses (0.5, 1]. */
export function cutLogoT(cut: number): number {
  return Math.max(0, Math.min(1, cut / 0.5))
}