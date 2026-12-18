import { motion, useReducedMotion } from 'framer-motion'
import type { DetailDiagramName } from '../../../data/industryDiagrams'
import { GeoIcon } from '../../GeoIcons'

type DetailOverviewDiagramProps = {
  name: DetailDiagramName
  backgroundColor: string
}

export function DetailOverviewDiagram({
  name,
  backgroundColor,
}: DetailOverviewDiagramProps) {
  const reduceMotion = useReducedMotion()

  const diagram = (
    <div
      className="detail-overview-diagram mx-auto flex w-[min(100%,220px)] max-w-full shrink-0 justify-center sm:w-[240px] lg:mx-0 lg:w-[min(100%,380px)] lg:max-w-[400px] lg:justify-end"
      style={{ ['--geo-bg' as string]: backgroundColor }}
    >
      <GeoIcon
        name={name}
        stroke={0.7}
        size={400}
        spectrum
        className="h-auto w-full max-w-full"
      />
    </div>
  )

  if (reduceMotion) {
    return diagram
  }

  return (
    <motion.div
      className="w-full lg:w-auto"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {diagram}
    </motion.div>
  )
}