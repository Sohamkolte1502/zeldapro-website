import { clsx } from 'clsx'
import { useEffect, useRef, useState } from 'react'
import '../../styles/floating-islands-scene.css'

const OUTLINE = '#1B0B3F'

const ROCK = '-45,0 45,0 22,56 0,76 -20,50'
const GRASS = 'M-45 0 C-30 -12 30 -12 45 0 C30 8 -30 8 -45 0Z'

type IslandExtras = 'main' | 'tree-a' | 'pink-crystal' | 'minimal'

function IslandRockGrass({
  strokeWidth,
  extra,
}: {
  strokeWidth: number
  extra: IslandExtras
}) {
  return (
    <>
      <polygon
        points={ROCK}
        fill="#6B3F9A"
        stroke={OUTLINE}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d={GRASS}
        fill="#2FA89A"
        stroke={OUTLINE}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {extra === 'main' ? (
        <>
          <circle
            className="fi-crystal-glow"
            cx={20}
            cy={-8}
            r={12}
            fill="white"
            opacity={0.45}
          />
          <rect x={-14} y={-18} width={3} height={12} fill="#5A3A2B" />
          <circle
            cx={-12}
            cy={-24}
            r={9}
            fill="#25897F"
            stroke={OUTLINE}
            strokeWidth={strokeWidth}
          />
          <polygon
            points="14,-6 20,-18 26,-6 20,2"
            fill="#9FE7FF"
            stroke={OUTLINE}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </>
      ) : null}
      {extra === 'tree-a' ? (
        <>
          <rect x={6} y={-8} width={3} height={10} fill="#5A3A2B" />
          <circle
            cx={8}
            cy={-14}
            r={9}
            fill="#25897F"
            stroke={OUTLINE}
            strokeWidth={strokeWidth}
          />
        </>
      ) : null}
      {extra === 'pink-crystal' ? (
        <polygon
          points="-6,-6 0,-22 6,-6 0,4"
          fill="#FFC9D6"
          stroke={OUTLINE}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      ) : null}
    </>
  )
}

export function FloatingIslandsScene() {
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
      className={clsx('floating-islands-scene', paused && 'floating-islands-scene--paused')}
    >
      <svg
        className="floating-islands-scene__svg"
        viewBox="0 0 300 352"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fi-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2B2A9E" />
            <stop offset="50%" stopColor="#7A5CE8" />
            <stop offset="100%" stopColor="#F29BC0" />
          </linearGradient>
        </defs>

        <rect width="300" height="352" fill="url(#fi-sky)" />

        <circle className="fi-star-1" cx={40} cy={50} r={1.2} fill="white" />
        <circle className="fi-star-3" cx={150} cy={30} r={1.2} fill="white" />
        <circle className="fi-star-2" cx={260} cy={40} r={1.2} fill="white" />

        <line
          className="fi-thread"
          x1={120}
          y1={170}
          x2={205}
          y2={115}
          stroke="#fff"
          strokeWidth={1.3}
          strokeOpacity={0.8}
          strokeDasharray="4 6"
        />
        <line
          className="fi-thread"
          x1={120}
          y1={170}
          x2={84}
          y2={268}
          stroke="#fff"
          strokeWidth={1.3}
          strokeOpacity={0.8}
          strokeDasharray="4 6"
        />

        <g transform="translate(240 240) scale(0.4)">
          <g className="fi-island-4">
            <IslandRockGrass strokeWidth={2.5} extra="minimal" />
          </g>
        </g>

        <g transform="translate(78 268) scale(0.55)">
          <g className="fi-island-3">
            <IslandRockGrass strokeWidth={1.82} extra="pink-crystal" />
          </g>
        </g>

        <g transform="translate(205 100) scale(0.7)">
          <g className="fi-island-2">
            <IslandRockGrass strokeWidth={1.43} extra="tree-a" />
          </g>
        </g>

        <g transform="translate(110 150) scale(1)">
          <g className="fi-island-1">
            <IslandRockGrass strokeWidth={1} extra="main" />
          </g>
        </g>
      </svg>
      <div className="floating-islands-scene__grain" aria-hidden="true" />
    </div>
  )
}