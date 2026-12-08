import { clsx } from 'clsx'
import { useEffect, useRef, useState } from 'react'
import '../../styles/industry-horizon-scene.css'

const OUTLINE = '#0B1530'

/** Eight sector accents (abstract nodes — no sector labels in art). */
const SECTOR_COLORS = [
  '#E85D75',
  '#2F4FE0',
  '#F5A623',
  '#7A6BFF',
  '#FF7A8A',
  '#19B6A6',
  '#5A8CFF',
  '#94A3B8',
] as const

const HUB = { x: 150, y: 208 }
const NODE_RADIUS = 92

function sectorPoints(count: number) {
  const start = Math.PI * 1.12
  const end = Math.PI * 1.88
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1)
    const a = start + (end - start) * t
    return {
      x: HUB.x + NODE_RADIUS * Math.cos(a),
      y: HUB.y + NODE_RADIUS * Math.sin(a) * 0.72,
    }
  })
}

export function IndustryHorizonScene() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const nodes = sectorPoints(8)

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
      className={clsx(
        'industry-horizon-scene',
        paused && 'industry-horizon-scene--paused',
      )}
    >
      <svg
        className="industry-horizon-scene__svg"
        viewBox="0 0 300 352"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ids-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081D29" />
            <stop offset="45%" stopColor="#0F4F5C" />
            <stop offset="78%" stopColor="#19B6A6" />
            <stop offset="100%" stopColor="#C5E8E4" />
          </linearGradient>
          <linearGradient id="ids-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE8C8" />
            <stop offset="100%" stopColor="#F5A623" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        <rect width="300" height="352" fill="url(#ids-sky)" />

        <circle cx={232} cy={62} r={28} fill="url(#ids-sun)" opacity={0.55} />
        <circle className="ids-beacon" cx={232} cy={62} r={4} fill="#FFF8E7" />

        <circle cx={52} cy={78} r={1.1} fill="white" opacity={0.7} />
        <circle cx={118} cy={48} r={1} fill="white" opacity={0.55} />
        <circle cx={188} cy={36} r={1.2} fill="white" opacity={0.65} />

        <g className="ids-hill--back">
          <path
            d="M0 280 C50 248 120 292 180 268 S280 250 300 278 L300 352 L0 352 Z"
            fill="#0C3542"
            stroke={OUTLINE}
            strokeWidth={1}
            strokeLinejoin="round"
          />
        </g>
        <g className="ids-hill--mid">
          <path
            d="M0 300 C70 278 140 318 210 292 S270 286 300 304 L300 352 L0 352 Z"
            fill="#157A6E"
            stroke={OUTLINE}
            strokeWidth={1}
            strokeLinejoin="round"
          />
        </g>
        <path
          d="M0 322 C60 308 130 330 200 314 S260 312 300 326 L300 352 L0 352 Z"
          fill="#2FA89A"
          stroke={OUTLINE}
          strokeWidth={1}
          strokeLinejoin="round"
        />

        {nodes.map((pt, i) => (
          <line
            key={`link-${i}`}
            className="ids-link"
            x1={HUB.x}
            y1={HUB.y - 28}
            x2={pt.x}
            y2={pt.y}
            stroke="#E8FFFA"
            strokeWidth={1.2}
            strokeOpacity={0.65}
            strokeDasharray="3 5"
          />
        ))}

        <g transform={`translate(${HUB.x} ${HUB.y})`}>
          <circle className="ids-hub-glow" cx={0} cy={-38} r={22} fill="#9FE8E0" />
          <rect
            x={-22}
            y={-52}
            width={44}
            height={52}
            rx={4}
            fill="#0B1530"
            stroke={OUTLINE}
            strokeWidth={1}
          />
          <rect x={-16} y={-44} width={14} height={10} rx={1} fill="#5A8CFF" opacity={0.9} />
          <rect x={2} y={-44} width={14} height={10} rx={1} fill="#19B6A6" opacity={0.85} />
          <rect x={-16} y={-30} width={14} height={10} rx={1} fill="#F5A623" opacity={0.8} />
          <rect x={2} y={-30} width={14} height={10} rx={1} fill="#E8FFFA" opacity={0.55} />
          <rect x={-4} y={-58} width={8} height={8} rx={1} fill="#081D29" stroke={OUTLINE} strokeWidth={1} />
          <line x1={0} y1={-58} x2={0} y2={-68} stroke={OUTLINE} strokeWidth={1.2} />
          <circle className="ids-beacon" cx={0} cy={-70} r={2.5} fill="#F5A623" />
        </g>

        {nodes.map((pt, i) => (
          <g key={`node-${i}`} transform={`translate(${pt.x} ${pt.y})`}>
            <g className={`ids-node--${i + 1}`}>
              <rect
                x={-9}
                y={-9}
                width={18}
                height={18}
                rx={5}
                fill={SECTOR_COLORS[i]}
                stroke={OUTLINE}
                strokeWidth={1}
              />
              <circle cx={0} cy={0} r={3} fill="white" opacity={0.85} />
            </g>
          </g>
        ))}
      </svg>
      <div className="industry-horizon-scene__grain" aria-hidden="true" />
    </div>
  )
}