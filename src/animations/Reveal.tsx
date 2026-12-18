import clsx from 'clsx'
import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useMatchMobile } from '../hooks/useMatchMobile'
import {
  easeOutPremium,
  offsetY,
  revealMotion,
  type RevealPreset,
} from './motionConfig'

export type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  /** `home` uses slightly stronger travel (home-new sections). Default `section`. */
  preset?: RevealPreset
}

export function Reveal({
  children,
  className,
  delay = 0,
  preset = 'section',
}: RevealProps) {
  const reduceMotion = useReducedMotion()
  const mobile = useMatchMobile()
  const motionCfg = revealMotion(preset, mobile)
  const y =
    preset === 'home'
      ? motionCfg.y
      : mobile
        ? offsetY.mobile
        : 24

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  const { once, margin, amount } = motionCfg.viewport

  return (
    <motion.div
      className={clsx(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once,
        margin,
        ...(amount !== undefined ? { amount } : {}),
      }}
      transition={{
        duration: motionCfg.duration,
        delay: delay * motionCfg.delayScale,
        ease: easeOutPremium,
      }}
    >
      {children}
    </motion.div>
  )
}