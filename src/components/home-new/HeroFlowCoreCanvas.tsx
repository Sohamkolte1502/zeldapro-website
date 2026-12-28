import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { servicesFlowCore } from '../../data/heroServicesFlow'
import styles from '../../sections/home-new/HomeHero.module.css'
import { attachServicesFlowSphere } from '../catalog/servicesFlowSphere'

type HeroFlowCoreCanvasProps = {
  cx: number
  cy: number
  size: number
  animate: boolean
}

export function HeroFlowCoreCanvas({ cx, cy, size, animate }: HeroFlowCoreCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    return attachServicesFlowSphere(canvas, { animate })
  }, [animate])

  const half = size / 2
  const labelH = 44

  return (
    <g className={styles.heroFlowCore}>
      <foreignObject
        x={cx - half}
        y={cy - half}
        width={size}
        height={size + labelH}
        className={styles.heroFlowCoreFo}
      >
        <div className={styles.heroFlowCoreStack}>
          <canvas ref={ref} className={styles.heroFlowCanvas} aria-hidden />
          <Link
            to={`/services/${servicesFlowCore.slug}`}
            className={styles.heroFlowCoreLabel}
          >
            {servicesFlowCore.label}
          </Link>
        </div>
      </foreignObject>
    </g>
  )
}