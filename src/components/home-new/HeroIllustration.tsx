import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { WindTurbines } from '../hero/WindTurbines'
import { HERO_WIND_TURBINES, turbineHub } from '../hero/windTurbineUtils'

type HeroIllustrationProps = {
  className?: string
  /** `backdrop` = full-bleed behind copy (desktop). `stacked` = below copy on mobile. */
  layout?: 'backdrop' | 'stacked'
  /** Mobile stacked: skip heavy entrance; keep subtle loops only. */
  mobileLite?: boolean
  /** GSAP hero intro targets this node (do not wrap in an extra div). */
  heroIntroIllust?: boolean
}

const STACKED_VIEWBOX = '120 200 1200 700'
/** Phone: full hill width, bottom-anchored. Desktop/tablet stacked viewBox stays above. */
const PHONE_VIEWBOX = '0 180 1440 720'

/** Core in right sky — below navbar safe zone */
const CORE = { x: 1080, y: 318 }

export function HeroIllustration({
  className,
  layout = 'backdrop',
  mobileLite = false,
  heroIntroIllust = false,
}: HeroIllustrationProps) {
  const root = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const animateHero = reduceMotion === false
  const stacked = layout === 'stacked'
  const [phone, setPhone] = useState(
    () =>
      stacked &&
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 767px)').matches,
  )
  const [inView, setInView] = useState(true)
  const [tabHidden, setTabHidden] = useState(false)
  const paused = !inView || tabHidden

  useEffect(() => {
    if (!stacked) return
    const mq = window.matchMedia('(max-width: 767px)')
    const apply = () => setPhone(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [stacked])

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
      {...(heroIntroIllust ? { 'data-hero': 'illust' as const } : {})}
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
        viewBox={
          stacked && phone ? PHONE_VIEWBOX : stacked ? STACKED_VIEWBOX : '0 0 1440 900'
        }
        preserveAspectRatio={stacked && phone ? 'xMidYMax slice' : 'xMidYMid slice'}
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

        <WindTurbines />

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
          {HERO_WIND_TURBINES.map((tower) => {
            const end = turbineHub(tower)
            const shared = {
              x1: CORE.x,
              y1: CORE.y,
              x2: end.x,
              y2: end.y,
              pathLength: 1 as const,
            }
            return (
              <g
                key={`flow-${tower.introClass}`}
                className={clsx(tower.hideMobile && 'hn-hero-shape--hide-mobile')}
              >
                <line
                  className={clsx('hn-hero-flow-line hn-hero-flow-glow', tower.flowClass)}
                  {...shared}
                  stroke="#FFE8A3"
                  strokeOpacity="0.28"
                  strokeWidth="4"
                />
                <line
                  className={clsx('hn-hero-flow-line', tower.flowClass)}
                  {...shared}
                  stroke="#FFE8A3"
                  strokeOpacity="0.85"
                  strokeWidth="1.5"
                />
              </g>
            )
          })}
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
              className="hn-hero-core-orbit"
              r="62"
              fill="none"
              stroke="#FFE8A3"
              strokeWidth="1.75"
              strokeDasharray="9 11"
              opacity="0.85"
            />
            <g className="hn-hero-satellite-orbit">
              <circle cx="0" cy="-58" r="5" fill="#C9D6FF" opacity="0.95" />
              <circle cx="0" cy="-58" r="2.5" fill="#FFF6D6" />
            </g>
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