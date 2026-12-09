import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useMatchMobile } from '../../hooks/useMatchMobile'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduce = useReducedMotion()
  const mobile = useMatchMobile()
  const offsetY = mobile ? 16 : 28
  const duration = mobile ? 0.45 : 0.7
  const viewportMargin = mobile ? '-8% 0px' : '-12% 0px'

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: offsetY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{ duration, delay: mobile ? delay * 0.65 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
