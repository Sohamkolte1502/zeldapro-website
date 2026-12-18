import { useEffect, useRef } from 'react'
import { interactionConfig } from './interactionConfig'
import { motionFeatures } from './motionConfig'
import { gsap } from './gsap'
import { useMotionPreference } from './useMotionPreference'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, .zp-magnetic, .zp-tilt, [data-cursor="hover"]'

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const { reducedMotion, desktop } = useMotionPreference()
  const enabled = motionFeatures.customCursor && desktop && !reducedMotion

  useEffect(() => {
    if (!enabled) return

    const html = document.documentElement
    html.classList.add('zp-cursor-active')

    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return

    const { smooth, hoverScale, pressScale } = interactionConfig.cursor
    let hovering = false
    let pressing = false

    const moveRing = gsap.quickTo(ring, 'x', { duration: smooth, ease: 'power3.out' })
    const moveRingY = gsap.quickTo(ring, 'y', { duration: smooth, ease: 'power3.out' })
    const moveDot = gsap.quickTo(dot, 'x', { duration: smooth * 0.85, ease: 'power3.out' })
    const moveDotY = gsap.quickTo(dot, 'y', { duration: smooth * 0.85, ease: 'power3.out' })
    const scaleRing = gsap.quickTo(ring, 'scale', { duration: 0.25, ease: 'power3.out' })

    const setScale = () => {
      if (pressing) scaleRing(pressScale)
      else if (hovering) scaleRing(hoverScale)
      else scaleRing(1)
    }

    const onMove = (event: MouseEvent) => {
      const x = event.clientX
      const y = event.clientY
      moveRing(x)
      moveRingY(y)
      moveDot(x)
      moveDotY(y)
    }

    const onOver = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest('input, textarea, select, [data-no-cursor]')) {
        hovering = false
        rootRef.current?.classList.add('zp-cursor--hidden')
        setScale()
        return
      }
      if (target.closest(INTERACTIVE_SELECTOR)) {
        hovering = true
        rootRef.current?.classList.remove('zp-cursor--hidden')
        setScale()
      }
    }

    const onOut = (event: MouseEvent) => {
      const related = event.relatedTarget
      if (related instanceof Element && related.closest(INTERACTIVE_SELECTOR)) return
      hovering = false
      rootRef.current?.classList.remove('zp-cursor--hidden')
      setScale()
    }

    const onDown = () => {
      pressing = true
      setScale()
    }
    const onUp = () => {
      pressing = false
      setScale()
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mouseout', onOut, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, scale: 1 })

    return () => {
      html.classList.remove('zp-cursor-active')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseout', onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      gsap.set([ring, dot], { clearProps: 'all' })
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={rootRef} className="zp-cursor" aria-hidden>
      <div ref={ringRef} className="zp-cursor__ring" />
      <div ref={dotRef} className="zp-cursor__dot" />
    </div>
  )
}