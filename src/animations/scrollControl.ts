import type Lenis from 'lenis'
import { lenisConfig } from './motionConfig'

let lenis: Lenis | null = null

/** ScrollTrigger must match Lenis scrollerProxy (lg+ uses documentElement). */
export function getScrollTriggerScroller(): Element | Window {
  if (typeof window === 'undefined') return window
  const usesLenisScroller =
    lenis !== null ||
    window.matchMedia(lenisConfig.desktopQuery).matches
  return usesLenisScroller ? document.documentElement : window
}

export function setLenis(instance: Lenis | null) {
  lenis = instance
}

export function getLenis() {
  return lenis
}

/** Scroll to top — works with or without Lenis */
export function scrollToTop(options?: { immediate?: boolean }) {
  const immediate = options?.immediate ?? true
  if (lenis) {
    lenis.scrollTo(0, { immediate })
    return
  }
  window.scrollTo({ top: 0, left: 0, behavior: immediate ? 'auto' : 'smooth' })
}