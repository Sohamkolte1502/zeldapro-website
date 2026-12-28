import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import {
  createElement,
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import { Link } from 'react-router-dom'
import {
  servicesFlowCore,
  servicesFlowLeft,
  servicesFlowPulseSec,
  servicesFlowRight,
  type ServicesFlowNode,
} from '../../data/servicesFlow'
import { iconForServiceSlug } from './catalogIcons'
import { attachServicesFlowSphere } from './servicesFlowSphere'
import '../../styles/services-flow.css'

type Anchor = { x: number; y: number }
type FlowPath = { id: string; d: string; direction: 'in' | 'out' }

function bezierPath(from: Anchor, to: Anchor, bend: number) {
  const c1x = from.x + (to.x - from.x) * 0.45 + bend
  const c2x = to.x - (to.x - from.x) * 0.45 - bend
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} C ${c1x.toFixed(2)} ${from.y.toFixed(2)}, ${c2x.toFixed(2)} ${to.y.toFixed(2)}, ${to.x.toFixed(2)} ${to.y.toFixed(2)}`
}

const FlowBox = forwardRef<
  HTMLAnchorElement,
  {
    node: ServicesFlowNode
    side: 'left' | 'right'
    index: number
    highlighted: string | null
    onHighlight: (id: string | null) => void
  }
>(function FlowBox({ node, side, index, highlighted, onHighlight }, ref) {
  const active = highlighted === node.id
  return (
    <Link
      ref={ref}
      to={`/services/${node.slug}`}
      className={clsx(
        'services-flow__box',
        side === 'left' ? 'services-flow__box--in' : 'services-flow__box--out',
        active && 'services-flow__box--active',
      )}
      style={{ '--box-i': index } as CSSProperties}
      data-flow-id={node.id}
      aria-label={node.label}
      title={node.label}
      onMouseEnter={() => onHighlight(node.id)}
      onMouseLeave={() => onHighlight(null)}
      onFocus={() => onHighlight(node.id)}
      onBlur={() => onHighlight(null)}
    >
      {createElement(iconForServiceSlug(node.slug), {
        className: 'services-flow__icon',
        strokeWidth: 1.75,
        'aria-hidden': true,
      })}
    </Link>
  )
})

export function ServicesFlowSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const coreRef = useRef<HTMLDivElement>(null)
  const leftRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const rightRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const reduceMotion = useReducedMotion() === true
  const [paths, setPaths] = useState<FlowPath[]>([])
  const [highlighted, setHighlighted] = useState<string | null>(null)
  const [inView, setInView] = useState(true)
  const titleId = useId()

  const measurePaths = useCallback(() => {
    const root = sectionRef.current
    const core = coreRef.current
    if (!root || !core) return
    const rootRect = root.getBoundingClientRect()
    const coreRect = core.getBoundingClientRect()
    const coreY = coreRect.top + coreRect.height / 2 - rootRect.top
    const next: FlowPath[] = []
    servicesFlowLeft.forEach((node, i) => {
      const el = leftRefs.current[i]
      if (!el) return
      const r = el.getBoundingClientRect()
      next.push({
        id: node.id,
        d: bezierPath(
          { x: r.right - rootRect.left, y: r.top + r.height / 2 - rootRect.top },
          { x: coreRect.left - rootRect.left + 8, y: coreY },
          28,
        ),
        direction: 'in',
      })
    })
    servicesFlowRight.forEach((node, i) => {
      const el = rightRefs.current[i]
      if (!el) return
      const r = el.getBoundingClientRect()
      next.push({
        id: node.id,
        d: bezierPath(
          { x: coreRect.right - rootRect.left - 8, y: coreY },
          { x: r.left - rootRect.left, y: r.top + r.height / 2 - rootRect.top },
          -28,
        ),
        direction: 'out',
      })
    })
    setPaths(next)
  }, [])

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return
    const ro = new ResizeObserver(() => measurePaths())
    ro.observe(root)
    const frame = requestAnimationFrame(() => measurePaths())
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
    }
  }, [measurePaths])

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.08 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !inView) return
    return attachServicesFlowSphere(canvas, { animate: !reduceMotion })
  }, [reduceMotion, inView])

  return (
    <section
      ref={sectionRef}
      className="services-flow"
      aria-labelledby={titleId}
      onKeyDown={(e: KeyboardEvent) => e.key === 'Escape' && setHighlighted(null)}
    >
      <h2 id={titleId} className="sr-only">
        How services connect through generative and agentic AI
      </h2>
      <svg className="services-flow__lines" aria-hidden width="100%" height="100%">
        <defs>
          <filter id="services-flow-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {paths.map((path) => (
          <path
            key={`${path.direction}-${path.id}`}
            d={path.d}
            className={clsx(
              'services-flow__path',
              path.direction === 'in' ? 'services-flow__path--in' : 'services-flow__path--out',
              highlighted === path.id && 'services-flow__path--active',
            )}
          />
        ))}
        {!reduceMotion &&
          paths.map((path, i) => (
            <circle
              key={`pulse-${path.id}`}
              r={3.2}
              className={
                path.direction === 'in' ? 'services-flow__pulse--in' : 'services-flow__pulse--out'
              }
              filter="url(#services-flow-glow)"
            >
              <animateMotion
                dur={`${servicesFlowPulseSec}s`}
                repeatCount="indefinite"
                begin={`${(i % 4) * 0.75}s`}
                path={path.d}
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0.42 0 0.2 1"
              />
            </circle>
          ))}
      </svg>
      <div className="services-flow__grid">
        <div className="services-flow__column">
          {servicesFlowLeft.map((node, i) => (
            <FlowBox
              key={node.id}
              node={node}
              side="left"
              index={i}
              highlighted={highlighted}
              onHighlight={setHighlighted}
              ref={(el) => {
                leftRefs.current[i] = el
              }}
            />
          ))}
        </div>
        <div className="services-flow__core" ref={coreRef}>
          <canvas ref={canvasRef} className="services-flow__canvas" aria-hidden />
          <Link to={`/services/${servicesFlowCore.slug}`} className="services-flow__core-label">
            {servicesFlowCore.label}
          </Link>
        </div>
        <div className="services-flow__column">
          {servicesFlowRight.map((node, i) => (
            <FlowBox
              key={node.id}
              node={node}
              side="right"
              index={i}
              highlighted={highlighted}
              onHighlight={setHighlighted}
              ref={(el) => {
                rightRefs.current[i] = el
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}