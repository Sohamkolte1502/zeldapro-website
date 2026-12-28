import Lenis from 'lenis'
import { useEffect, type ReactNode } from 'react'
import { ensureGsapPlugins, gsap, ScrollTrigger } from './gsap'
import { lenisConfig } from './motionConfig'
import { setLenis } from './scrollControl'
import { useMotionPreference } from './useMotionPreference'

type SmoothScrollProps = {
  children: ReactNode
}

/**
 * Lenis on desktop (lg+), native scroll on mobile and when reduced motion is on.
 * ScrollTrigger scroll position is driven through gsap.ticker.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const { enableLenis, reducedMotion } = useMotionPreference()

  useEffect(() => {
    if (!enableLenis) {
      setLenis(null)
      document.documentElement.classList.remove('lenis', 'lenis-smooth')
      return
    }

    ensureGsapPlugins()

    const lenis = new Lenis({
      lerp: lenisConfig.lerp,
      wheelMultiplier: lenisConfig.wheelMultiplier,
      touchMultiplier: lenisConfig.touchMultiplier,
      smoothWheel: lenisConfig.smoothWheel,
    })

    setLenis(lenis)
    document.documentElement.classList.add('lenis', 'lenis-smooth')

    const root = document.documentElement
    ScrollTrigger.scrollerProxy(root, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value as number, { immediate: true })
        }
        return lenis.scroll
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        }
      },
      pinType: root.style.transform ? 'transform' : 'fixed',
    })

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.defaults({ scroller: root })
    ScrollTrigger.refresh()

    return () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(tick)
      ScrollTrigger.defaults({ scroller: window })
      ScrollTrigger.scrollerProxy(root, {})
      lenis.destroy()
      setLenis(null)
      document.documentElement.classList.remove('lenis', 'lenis-smooth')
    }
  }, [enableLenis])

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false'
    return () => {
      delete document.documentElement.dataset.reducedMotion
    }
  }, [reducedMotion])

  return children
}