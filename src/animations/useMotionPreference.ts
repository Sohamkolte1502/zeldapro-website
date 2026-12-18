import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { lenisConfig, motionFeatures } from './motionConfig'

export function usePrefersReducedMotionMedia() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return reduced
}

/** Desktop viewport (Lenis target band) */
export function useLenisViewport() {
  const [desktop, setDesktop] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(lenisConfig.desktopQuery).matches,
  )

  useEffect(() => {
    const mq = window.matchMedia(lenisConfig.desktopQuery)
    const sync = () => setDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return desktop
}

/**
 * Combined motion gate: honors OS reduced motion + project feature flags.
 * `enableLenis` is true only on desktop when Lenis is allowed.
 */
export function useMotionPreference() {
  const framerReduce = useReducedMotion()
  const mediaReduce = usePrefersReducedMotionMedia()
  const reducedMotion = Boolean(framerReduce ?? mediaReduce)
  const desktop = useLenisViewport()
  const enableLenis =
    motionFeatures.lenis && desktop && !reducedMotion

  return { reducedMotion, desktop, enableLenis }
}