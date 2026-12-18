import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { CustomCursor } from './CustomCursor'
import { refreshInteractionBindings } from './interactionBindings'
import { motionFeatures } from './motionConfig'
import { useMotionPreference } from './useMotionPreference'

export function SiteInteractions() {
  const { pathname } = useLocation()
  const { reducedMotion, desktop } = useMotionPreference()
  const interactionsOn =
    desktop &&
    !reducedMotion &&
    (motionFeatures.customCursor ||
      motionFeatures.magneticButtons ||
      motionFeatures.cardTilt)

  useEffect(() => {
    if (!interactionsOn) return

    let teardown: (() => void) | undefined
    const rafId = requestAnimationFrame(() => {
      teardown = refreshInteractionBindings(document)
    })

    return () => {
      cancelAnimationFrame(rafId)
      teardown?.()
    }
  }, [interactionsOn, pathname])

  return motionFeatures.customCursor ? <CustomCursor /> : null
}