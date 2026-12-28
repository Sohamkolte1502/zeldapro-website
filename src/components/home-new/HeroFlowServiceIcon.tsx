import clsx from 'clsx'
import { createElement, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { ServicesFlowNode } from '../../data/heroServicesFlow'
import styles from '../../sections/home-new/HomeHero.module.css'
import { iconForServiceSlug } from '../catalog/catalogIcons'

type HeroFlowServiceIconProps = {
  cx: number
  cy: number
  size: number
  node: ServicesFlowNode
  side: 'in' | 'out'
  index: number
}

export function HeroFlowServiceIcon({
  cx,
  cy,
  size,
  node,
  side,
  index,
}: HeroFlowServiceIconProps) {
  const half = size / 2

  return (
    <foreignObject
      x={cx - half}
      y={cy - half}
      width={size}
      height={size}
      className={styles.heroFlowIconFo}
    >
      <Link
        to={`/services/${node.slug}`}
        className={clsx(
          styles.heroFlowIconBox,
          side === 'out' && styles.heroFlowIconBoxOut,
        )}
        style={{ '--box-i': index } as CSSProperties}
        aria-label={node.label}
        title={node.label}
      >
        {createElement(iconForServiceSlug(node.slug), {
          className: styles.heroFlowIconSvg,
          strokeWidth: 1.75,
          'aria-hidden': true,
        })}
      </Link>
    </foreignObject>
  )
}