import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ensureGsapPlugins, ScrollTrigger } from './gsap'
import { scrollToTop } from './scrollControl'

/**
 * Resets scroll on navigation and refreshes ScrollTrigger measurements.
 */
export function RouteScrollSync() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    scrollToTop({ immediate: true })
    ensureGsapPlugins()

    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}