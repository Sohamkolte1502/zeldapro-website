import { useEffect, useState } from 'react'

export type HeroMode = 'live' | 'fallback'

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl') ?? canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

/** Fallback mode uses `HeroFallback` + pinned scroll on /home-v5 (`HomeV5Page`, `FallbackZCut`). */
export function useHeroMode(): HeroMode {
  const [mode, setMode] = useState<HeroMode>('fallback')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const narrow = window.innerWidth < 768
    const noGl = !hasWebGL()
    const lowCpu =
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2
    if (reduced || narrow || noGl || lowCpu) setMode('fallback')
    else setMode('live')
  }, [])

  return mode
}