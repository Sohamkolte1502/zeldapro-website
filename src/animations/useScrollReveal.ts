import { useGSAP } from '@gsap/react'
import { useReducedMotion } from 'framer-motion'
import { type RefObject } from 'react'
import { useMatchMobile } from '../hooks/useMatchMobile'
import { ensureGsapPlugins, gsap } from './gsap'
import {
  mountScrollHeadingReveal,
  mountScrollRevealBatch,
  type ScrollRevealBatchOptions,
} from './scrollRevealMounts'

export function useScrollRevealBatch(
  rootRef: RefObject<HTMLElement | null>,
  options?: Partial<Pick<ScrollRevealBatchOptions, 'itemSelector' | 'start'>>,
) {
  const reduced = useReducedMotion()
  const mobile = useMatchMobile()

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || reduced) return

      ensureGsapPlugins()

      const ctx = gsap.context(() => {
        mountScrollRevealBatch(root, {
          mobile,
          itemSelector: options?.itemSelector,
          start: options?.start,
        })
      }, root)

      return () => ctx.revert()
    },
    { scope: rootRef, dependencies: [reduced, mobile, options?.itemSelector, options?.start] },
  )
}

export function useScrollRevealHeading(rootRef: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion()
  const mobile = useMatchMobile()

  useGSAP(
    () => {
      const heading = rootRef.current
      if (!heading || reduced) return

      ensureGsapPlugins()

      const ctx = gsap.context(() => {
        mountScrollHeadingReveal(heading, { mobile })
      }, heading)

      return () => ctx.revert()
    },
    { scope: rootRef, dependencies: [reduced, mobile] },
  )
}