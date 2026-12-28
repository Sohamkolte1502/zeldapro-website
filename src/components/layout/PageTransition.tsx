import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { type ReactNode } from 'react'
import { easeOutPremium, motionFeatures } from '../../animations/motionConfig'
import { transitionConfig } from '../../animations/transitionConfig'

type PageTransitionProps = {
  children: ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()

  if (reduceMotion || !motionFeatures.pageTransitions) {
    return <div key={pathname}>{children}</div>
  }

  const { enterY, exitY, duration } = transitionConfig.route

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        className="page-transition-shell"
        initial={{ opacity: 0, y: enterY }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: exitY }}
        transition={{ duration, ease: easeOutPremium }}
        onAnimationComplete={(definition) => {
          if (
            typeof definition === 'object' &&
            definition !== null &&
            'opacity' in definition &&
            definition.opacity === 1
          ) {
            window.dispatchEvent(new CustomEvent('zp:page-enter'))
          }
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}