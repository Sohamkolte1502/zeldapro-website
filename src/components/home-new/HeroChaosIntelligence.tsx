import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { heroFlowCore, heroFlowCycleSec, heroFlowInPaths } from '../../data/heroChaosFlow'
import {
  heroFlowCanvasSize,
  heroFlowCanvasSizeLite,
  heroServiceAnchorYs,
  heroServiceColumns,
  heroServiceInPath,
  heroServiceNodes,
  heroServiceOutPath,
  servicesFlowPulseSec,
} from '../../data/heroServicesFlow'
import styles from '../../sections/home-new/HomeHero.module.css'
import { HeroFlowCoreCanvas } from './HeroFlowCoreCanvas'
import { HeroFlowServiceIcon } from './HeroFlowServiceIcon'

type HeroChaosIntelligenceProps = {
  mobileLite?: boolean
}

export function HeroChaosIntelligence({ mobileLite = false }: HeroChaosIntelligenceProps) {
  const reduceMotion = useReducedMotion()
  const staticScene = reduceMotion === true
  const { x: cx, y: cy } = heroFlowCore
  const cols = heroServiceColumns(mobileLite)
  const { left, right } = heroServiceNodes(mobileLite)
  const gap = mobileLite ? 92 : 80
  const leftYs = heroServiceAnchorYs(left.length, cy, gap)
  const rightYs = heroServiceAnchorYs(right.length, cy, gap)
  const canvasSize = mobileLite ? heroFlowCanvasSizeLite : heroFlowCanvasSize
  const halfBox = cols.boxSize / 2

  const inPaths = mobileLite ? heroFlowInPaths.slice(0, 6) : heroFlowInPaths

  const hubPaths: Array<{ id: string; d: string; direction: 'in' | 'out'; pulseIndex: number }> =
    []
  left.forEach((node, i) => {
    const y = leftYs[i] ?? cy
    hubPaths.push({
      id: node.id,
      d: heroServiceInPath(cols.leftX + halfBox, y, cx, cy),
      direction: 'in',
      pulseIndex: i,
    })
  })
  right.forEach((node, i) => {
    const y = rightYs[i] ?? cy
    hubPaths.push({
      id: node.id,
      d: heroServiceOutPath(cols.rightX - halfBox, y, cx, cy),
      direction: 'out',
      pulseIndex: left.length + i,
    })
  })

  return (
    <g
      className={clsx(styles.chaosFlow, staticScene && styles.chaosFlowStatic)}
      style={{ '--flow-cycle': `${heroFlowCycleSec}s` } as CSSProperties}
      aria-hidden
    >
      <ellipse
        className={styles.chaosCoreAura}
        cx={cx}
        cy={cy}
        rx={mobileLite ? 150 : 190}
        ry={mobileLite ? 118 : 148}
        fill="url(#hh-core-glow)"
        filter="url(#hh-soft)"
      />

      <g className={styles.chaosInbound}>
        {inPaths.map((path, i) =>
          staticScene ? (
            <circle
              key={path}
              className={styles.chaosParticle}
              cx={cx + 36}
              cy={cy - 24 + (i % 5) * 14}
              r={2.2}
            />
          ) : (
            <circle key={path} className={styles.chaosParticle} r={2.4} fill="#7DD3FC">
              <animateMotion
                dur={`${heroFlowCycleSec}s`}
                repeatCount="indefinite"
                begin={`${i * 0.85}s`}
                path={path}
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0.42 0 0.2 1"
              />
            </circle>
          ),
        )}
      </g>

      <g className={styles.heroFlowHub}>
        {hubPaths.map((path) => (
          <path
            key={`line-${path.direction}-${path.id}`}
            d={path.d}
            className={clsx(
              styles.heroFlowPath,
              path.direction === 'in' ? styles.heroFlowPathIn : styles.heroFlowPathOut,
            )}
          />
        ))}
        {!staticScene &&
          hubPaths.map((path) => (
            <circle
              key={`pulse-${path.id}`}
              r={3}
              className={
                path.direction === 'in' ? styles.heroFlowPulseIn : styles.heroFlowPulseOut
              }
              filter="url(#hh-glow)"
            >
              <animateMotion
                dur={`${servicesFlowPulseSec}s`}
                repeatCount="indefinite"
                begin={`${path.pulseIndex * 0.75}s`}
                path={path.d}
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0.42 0 0.2 1"
              />
            </circle>
          ))}
      </g>

      <HeroFlowCoreCanvas cx={cx} cy={cy} size={canvasSize} animate={!staticScene} />

      {left.map((node, i) => (
        <HeroFlowServiceIcon
          key={node.id}
          cx={cols.leftX}
          cy={leftYs[i] ?? cy}
          size={cols.boxSize}
          node={node}
          side="in"
          index={i}
        />
      ))}
      {right.map((node, i) => (
        <HeroFlowServiceIcon
          key={node.id}
          cx={cols.rightX}
          cy={rightYs[i] ?? cy}
          size={cols.boxSize}
          node={node}
          side="out"
          index={i}
        />
      ))}
    </g>
  )
}