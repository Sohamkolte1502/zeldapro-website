import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { CustomCursor } from './CustomCursor'
import { refreshInteractionBindings } from './interactionBindings'
import { motionFeatures } from './motionConfig'
import { useMotionPreference } from './useMotionPreference'

const PAGE_ENTER_EVENT = 'zp:page-enter'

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

    const html = document.documentElement

    const bind = () => {
      teardown?.()
      teardown = refreshInteractionBindings(document)
      html.classList.add('zp-interactions-bound')
    }

    const unbind = () => {
      teardown?.()
      teardown = undefined
      html.classList.remove('zp-interactions-bound')
    }

    bind()
    window.addEventListener(PAGE_ENTER_EVENT, bind)

    return () => {
      window.removeEventListener(PAGE_ENTER_EVENT, bind)
      unbind()
    }
  }, [interactionsOn, pathname])

  return motionFeatures.customCursor ? <CustomCursor /> : null
}