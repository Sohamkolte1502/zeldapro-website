import { useGSAP } from '@gsap/react'
import { useReducedMotion } from 'framer-motion'
import { type RefObject } from 'react'
import { useMatchMobile } from '../hooks/useMatchMobile'
import { ensureGsapPlugins, gsap } from './gsap'
import {
  createHeroIntroTimeline,
  type HeroIntroVariant,
} from './heroIntroTimeline'

export function useHeroIntro(
  rootRef: RefObject<HTMLElement | null>,
  variant: HeroIntroVariant,
  pace: 'default' | 'slow' = 'default',
) {
  const reduced = useReducedMotion()
  const mobile = useMatchMobile()

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || reduced) return

      ensureGsapPlugins()
      root.classList.add('hero-intro--active')

      const ctx = gsap.context(() => {
        createHeroIntroTimeline(root, { mobile, variant, pace: pace })
      }, root)

      return () => {
        ctx.revert()
        root.classList.remove('hero-intro--active')
      }
    },
    { scope: rootRef, dependencies: [reduced, mobile, variant, pace] },
  )
}