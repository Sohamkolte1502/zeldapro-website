import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

type HeroIllustrationProps = {
  className?: string
  /** `backdrop` = full-bleed behind copy (desktop). `stacked` = below copy on mobile. */
  layout?: 'backdrop' | 'stacked'
  /** Mobile stacked: skip heavy entrance; keep subtle loops only. */
  mobileLite?: boolean
}

const STACKED_VIEWBOX = '120 200 1200 700'

/** Core in right sky — below navbar safe zone */
const CORE = { x: 1080, y: 318 }

const TOWERS = [
  { x: 1000, top: 632, h: 88, beacon: 'hn-hero-beacon--2', intro: 'hn-hero-intro-tower--a' },
  { x: 748, top: 668, h: 58, beacon: 'hn-hero-beacon--1', intro: 'hn-hero-intro-tower--b' },
  { x: 1240, top: 658, h: 68, beacon: 'hn-hero-beacon--3', intro: 'hn-hero-intro-tower--c' },
] as const

function FacetedTower({
  x,
  top,
  h,
  beacon,
  intro,
}: (typeof TOWERS)[number]) {
  const base = top + h
  const w = 22 + h * 0.12
  return (
    <g
      className={clsx(
        'hn-hero-intro-tower',
        intro,
        intro === 'hn-hero-intro-tower--b' && 'hn-hero-shape--hide-mobile',
      )}
    >
      <g transform={`translate(${x} ${base})`} style={{ transformBox: 'fill-box' }}>
        <polygon points={`${-w},0 0,${-h} ${w},0`} fill="#0E5A60" />
        <polygon
          points={`0,${-h} ${w},0 ${w * 0.55},${-h * 0.55}`}
          fill="#14707A"
          opacity="0.95"
        />
        <polygon
          points={`0,${-h} ${-w * 0.55},${-h * 0.55} 0,${-h * 0.25}`}
          fill="#0E5A60"
          opacity="0.98"
        />
        <g className={clsx('hn-hero-beacon', beacon)} transform={`translate(0 ${-h - 6})`}>
          <circle r="7" fill="#FFC23D" opacity="0.45" />
          <circle r="4.5" fill="#FFC23D" />
          <circle r="2" fill="#FFF6D6" />
        </g>
      </g>
    </g>
  )
}

export function HeroIllustration({
  className,
  layout = 'backdrop',
  mobileLite = false,
}: HeroIllustrationProps) {
  const root = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const animateHero = reduceMotion === false
  const stacked = layout === 'stacked'
  const [inView, setInView] = useState(true)
  const [tabHidden, setTabHidden] = useState(false)
  const paused = !inView || tabHidden

  useEffect(() => {
    const node = root.current
    if (!node || !animateHero) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.05,
      rootMargin: '40px 0px',
    })
    io.observe(node)
    return () => io.disconnect()
  }, [animateHero])

  useEffect(() => {
    if (!animateHero) return
    const onVisibility = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    setTabHidden(document.hidden)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [animateHero])

  return (
    <div
      ref={root}
      className={clsx(
        'hn-hero-scene pointer-events-none overflow-hidden bg-[#0d2163]',
        stacked
          ? 'hn-hero-scene--stacked relative w-full'
          : 'hn-hero-scene--backdrop absolute inset-0',
        !animateHero && 'hn-hero-scene--static',
        mobileLite && stacked && 'hn-hero-scene--mobile-lite',
        paused && 'hn-hero-scene--paused',
        className,
      )}
      aria-hidden
    >
      <div className="hn-hero-scene__sky hn-hero-intro-sky absolute inset-0" />
      <svg
        className={clsx(
          'hn-hero-scene__art h-full w-full',
          stacked ? 'hn-hero-scene__art--stacked' : 'absolute inset-0',
        )}
        viewBox={stacked ? STACKED_VIEWBOX : '0 0 1440 900'}
        preserveAspectRatio={stacked ? 'xMidYMax meet' : 'xMidYMid slice'}
      >
        <g className="hn-hero-scene__shapes hn-hero-intro-shapes" opacity="0.42">
          <rect x="168" y="200" width="20" height="20" rx="6" fill="#B7C6FF" />
          <circle cx="280" cy="268" r="10" fill="#9FB4FF" />
          <polygon points="380,168 398,142 416,168" fill="#C9D6FF" />
          <rect
            className="hn-hero-shape--hide-mobile"
            x="120"
            y="340"
            width="18"
            height="18"
            rx="5"
            fill="#C9D6FF"
            opacity="0.85"
          />
          <circle
            className="hn-hero-shape--hide-mobile"
            cx="220"
            cy="420"
            r="8"
            fill="#9FB4FF"
            opacity="0.7"
          />
        </g>

        <g className="hn-hero-scene__hill-back hn-hero-intro-hill-back">
          <polygon
            points="0,728 140,668 300,682 460,658 640,672 860,652 1060,665 1280,648 1440,662 1440,900 0,900"
            fill="#7A7D85"
          />
          <polygon
            points="140,668 240,688 300,682 360,658 460,658 500,676"
            fill="#8D909A"
            opacity="0.92"
          />
          <polygon
            points="860,652 980,638 1060,665 1120,648 1280,648 1220,672"
            fill="#666A74"
            opacity="0.88"
          />
        </g>

        {TOWERS.map((t) => (
          <FacetedTower key={t.x} {...t} />
        ))}

        <g className="hn-hero-scene__hill-mid hn-hero-intro-hill-mid">
          <polygon
            points="0,778 180,728 360,742 520,712 740,732 960,708 1180,728 1440,712 1440,900 0,900"
            fill="#529A90"
          />
          <polygon
            points="180,728 300,748 360,742 420,718 520,712 560,730"
            fill="#63ADA3"
            opacity="0.9"
          />
          <polygon
            points="740,732 880,718 960,708 1040,724 1180,728 1120,748"
            fill="#3F877E"
            opacity="0.85"
          />
        </g>

        <g className="hn-hero-scene__hill-front hn-hero-intro-hill-front">
          <polygon
            points="0,828 200,808 420,818 640,798 900,812 1180,802 1440,818 1440,900 0,900"
            fill="#13666B"
          />
          <polygon
            points="200,808 320,822 420,818 500,805 640,798 580,818"
            fill="#1A767A"
            opacity="0.88"
          />
          <polygon
            points="900,812 1040,798 1180,802 1260,815 1440,818 1380,838"
            fill="#0E5A60"
            opacity="0.9"
          />
        </g>

        <g className="hn-hero-intro-flows">
          {TOWERS.map((t) => (
            <line
              key={`flow-${t.x}`}
              className={clsx(t.intro === 'hn-hero-intro-tower--b' && 'hn-hero-shape--hide-mobile')}
              x1={CORE.x}
              y1={CORE.y}
              x2={t.x}
              y2={t.top - 8}
              stroke="#FFE8A3"
              strokeOpacity="0.85"
              strokeWidth="1.75"
              strokeDasharray="10 8"
            />
          ))}
        </g>

        <g transform={`translate(${CORE.x} ${CORE.y})`}>
          <g className="hn-hero-intro-core">
            <ellipse
              className="hn-hero-halo-breathe"
              cx="0"
              cy="0"
              rx="88"
              ry="84"
              fill="#E6DCC0"
              opacity="0.5"
            />
            <circle
              r="62"
              fill="none"
              stroke="#FFE8A3"
              strokeWidth="1.75"
              strokeDasharray="9 11"
              opacity="0.85"
            />
            <circle cx="0" cy="-58" r="5" fill="#C9D6FF" opacity="0.95" />
            <circle cx="0" cy="-58" r="2.5" fill="#FFF6D6" />
            <circle r="38" fill="#F0B429" />
            <polygon
              points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11"
              fill="#F3D98B"
              opacity="0.92"
            />
            <circle r="14" fill="#FFF6D6" />
          </g>
        </g>
      </svg>
    </div>
  )
}