import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useEffect, useRef, useState, type RefObject } from 'react'
import type { InnerHeroScene } from './innerHeroConfig'
import { attachInnerHeroIdle, buildInnerHeroTimeline } from './innerHeroMotion'

gsap.registerPlugin(MotionPathPlugin)

export function useInnerHeroAnimation(
  root: RefObject<HTMLElement | null>,
  scene: InnerHeroScene,
  reduce: boolean | null,
) {
  const idleRef = useRef<gsap.core.Tween[]>([])
  const introRef = useRef<gsap.core.Timeline | null>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const node = root.current
    if (!node) return
    const io = new IntersectionObserver(
      ([e]) => setPaused(!e.isIntersecting),
      { threshold: 0.05 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [root])

  useEffect(() => {
    introRef.current?.paused(paused)
    idleRef.current.forEach((t) => (paused ? t.pause() : t.play()))
  }, [paused])

  useGSAP(
    () => {
      const el = root.current
      if (!el) return

      introRef.current?.kill()
      idleRef.current.forEach((t) => t.kill())
      idleRef.current = []

      if (reduce) return

      const intro = buildInnerHeroTimeline(el, scene)
      const d = intro.duration()
      if (d > 1.5) intro.timeScale(d / 1.5)
      introRef.current = intro
      idleRef.current = attachInnerHeroIdle(el, scene)

      return () => {
        intro.kill()
        idleRef.current.forEach((t) => t.kill())
      }
    },
    { scope: root, dependencies: [scene, reduce] },
  )

  return paused
}