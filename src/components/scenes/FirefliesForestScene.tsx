import { clsx } from 'clsx'
import { useEffect, useRef, useState } from 'react'
import '../../styles/fireflies-forest-scene.css'

const OUTLINE = '#06161F'

type FireflyProps = {
  x: number
  y: number
  wander: 'a' | 'b' | 'c'
  delay: number
  twinkle: number
  bright?: boolean
  small?: boolean
}

function Firefly({ x, y, wander, delay, twinkle, bright, small }: FireflyProps) {
  const haloR = bright ? 10 : small ? 6 : 8
  const glowId = bright ? 'ff-glow-bright' : 'ff-glow'

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={clsx(`ff-wander-${wander}`, `ff-wander-delay-${delay}`)}>
        <circle
          className={`ff-halo-tw--${twinkle}`}
          r={haloR}
          fill={`url(#${glowId})`}
        />
        <circle r={1.8} fill="#FFD6D6" />
      </g>
    </g>
  )
}

const BACK_PINES: Array<[number, number]> = [
  [40, 232],
  [76, 226],
  [120, 230],
  [190, 222],
  [240, 218],
  [272, 222],
]

const FRONT_PINES: Array<[number, number, number]> = [
  [30, 290, 1.5],
  [72, 296, 1.2],
  [240, 286, 1.6],
  [282, 292, 1.3],
]

export function FirefliesForestScene() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        setPaused(!entry.isIntersecting)
      },
      { root: null, rootMargin: '0px', threshold: 0.05 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className={clsx('fireflies-forest-scene', paused && 'fireflies-forest-scene--paused')}
    >
      <svg
        className="fireflies-forest-scene__svg"
        viewBox="0 0 300 352"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ff-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F1B4D" />
            <stop offset="60%" stopColor="#1E3F8A" />
            <stop offset="100%" stopColor="#3FB2A8" />
          </linearGradient>
          <radialGradient id="ff-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF5A6E" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#FF5A6E" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ff-glow-bright" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF3B4E" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#FF3B4E" stopOpacity={0} />
          </radialGradient>
          <g
            id="ff-pine"
            stroke={OUTLINE}
            strokeWidth={0.8}
            strokeLinejoin="round"
          >
            <polygon points="-12,0 0,-26 12,0" />
            <polygon points="-9,-14 0,-38 9,-14" />
            <polygon points="-6,-28 0,-48 6,-28" />
            <rect x={-2} y={0} width={4} height={6} />
          </g>
        </defs>

        <rect width="300" height="352" fill="url(#ff-sky)" />

        <circle className="ff-star--1" cx={50} cy={40} r={1.2} fill="white" />
        <circle className="ff-star--2" cx={170} cy={30} r={1.2} fill="white" />
        <circle className="ff-star--3" cx={260} cy={70} r={1.2} fill="white" />
        <circle className="ff-star--4" cx={110} cy={80} r={1.2} fill="white" />

        <path
          d="M0 232 C70 207 140 237 210 217 S280 212 300 222 L300 352 L0 352Z"
          fill="#14405A"
          stroke={OUTLINE}
          strokeWidth={1}
          strokeLinejoin="round"
        />

        {BACK_PINES.map(([x, y]) => (
          <use
            key={`back-${x}-${y}`}
            href="#ff-pine"
            fill="#0E3A47"
            transform={`translate(${x} ${y})`}
          />
        ))}

        <Firefly x={110} y={250} wander="a" delay={0} twinkle={1} bright />
        <Firefly x={200} y={260} wander="b" delay={1} twinkle={2} />
        <Firefly x={150} y={240} wander="c" delay={2} twinkle={3} bright />
        <Firefly x={70} y={262} wander="b" delay={3} twinkle={4} />
        <Firefly x={235} y={244} wander="a" delay={4} twinkle={5} />
        <Firefly x={128} y={218} wander="b" delay={6} twinkle={7} small />
        <Firefly x={218} y={208} wander="a" delay={7} twinkle={8} small />

        <path
          d="M0 284 C80 262 170 292 300 268 L300 352 L0 352Z"
          fill="#0A2A38"
          stroke={OUTLINE}
          strokeWidth={1}
          strokeLinejoin="round"
        />
        <path
          d="M130 352 C 140 322 162 304 152 284 L172 284 C 177 308 192 328 214 352Z"
          fill="#1C6F73"
          opacity={0.75}
        />

        <Firefly x={180} y={300} wander="c" delay={5} twinkle={6} />

        {FRONT_PINES.map(([x, y, s]) => (
          <use
            key={`front-${x}-${y}`}
            href="#ff-pine"
            fill="#06202B"
            transform={`translate(${x} ${y}) scale(${s})`}
          />
        ))}
      </svg>
      <div className="fireflies-forest-scene__grain" aria-hidden="true" />
    </div>
  )
}