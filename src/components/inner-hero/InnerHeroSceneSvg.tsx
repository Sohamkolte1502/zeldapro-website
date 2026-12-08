import { useId } from 'react'
import { ContactMessageSceneSvg } from './ContactMessageSceneSvg'
import { InnerHeroClouds } from './InnerHeroClouds'
import type { InnerHeroScene } from './innerHeroConfig'

const PAL = {
  navy: '#0B1F5C',
  blue: '#2F4FE0',
  violet: '#7A6BFF',
  coral: '#FF7A8A',
  peach: '#FFB07A',
  teal: '#19B6A6',
  liteTeal: '#4FD9C8',
  amber: '#FFC23D',
  softAmber: '#FFE8A3',
} as const

function hex(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
  }).join(' ')
}

type Props = {
  scene: InnerHeroScene
  reduceMotion?: boolean
  /** Full-bleed crop for Cyera-style hero panels */
  presentation?: 'default' | 'cover'
}

export function InnerHeroSceneSvg({
  scene,
  reduceMotion,
  presentation = 'default',
}: Props) {
  const uid = useId().replace(/:/g, '')

  if (scene === 'contact') {
    return <ContactMessageSceneSvg reduced={reduceMotion} />
  }

  const cover = presentation === 'cover'

  return (
    <svg
      viewBox={cover ? '60 35 360 130' : '0 8 480 208'}
      className={cover ? 'inner-hero__scene-wrap inner-hero__scene-wrap--cover' : 'inner-hero__scene-wrap'}
      preserveAspectRatio={cover ? 'xMidYMid meet' : 'xMidYMid meet'}
      aria-hidden
    >
      <defs>
        {!cover ? (
          <radialGradient id={`${uid}-scene-glow`} cx="50%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#081433" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#112770" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#112770" stopOpacity="0" />
          </radialGradient>
        ) : null}
        <filter id={`${uid}-art-lift`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#081433" floodOpacity="0.32" />
        </filter>
      </defs>
      {!cover ? (
        <ellipse cx="240" cy="98" rx="200" ry="72" fill={`url(#${uid}-scene-glow)`} />
      ) : null}
      {!cover ? <InnerHeroClouds /> : null}
      <g className="inner-hero__scene-art" filter={cover ? undefined : `url(#${uid}-art-lift)`}>
      {scene === 'industries' && <IndustriesScene uid={uid} />}
      {scene === 'solutions' && <SolutionsScene uid={uid} />}
      {scene === 'services' && <ServicesScene uid={uid} />}
      {scene === 'about' && <AboutScene uid={uid} />}
      {scene === 'insights' && <InsightsScene uid={uid} />}
      </g>
    </svg>
  )
}

function IndustriesScene({ uid }: { uid: string }) {
  const cx = 240
  const cy = 102
  const tiles = [
    { a: -Math.PI / 2, c: PAL.teal, g: '+' },
    { a: -Math.PI / 2 + (2 * Math.PI) / 5, c: PAL.amber, g: '◯' },
    { a: -Math.PI / 2 + (4 * Math.PI) / 5, c: PAL.coral, g: '▤' },
    { a: -Math.PI / 2 + (6 * Math.PI) / 5, c: PAL.blue, g: '⚙' },
    { a: -Math.PI / 2 + (8 * Math.PI) / 5, c: PAL.violet, g: '⚡' },
  ]
  const R = 62
  return (
    <g data-ih-scene="industries">
      <defs>
        <radialGradient id={`${uid}-ic`} cx="40%" cy="35%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="45%" stopColor={PAL.violet} />
          <stop offset="100%" stopColor={PAL.blue} />
        </radialGradient>
      </defs>
      {tiles.map((t, i) => {
        const tx = cx + R * Math.cos(t.a)
        const ty = cy + R * Math.sin(t.a)
        return (
          <g key={i}>
            <line
              data-ih-ih-flow
              x1={cx}
              y1={cy}
              x2={tx}
              y2={ty}
              stroke={PAL.liteTeal}
              strokeWidth="1.5"
              strokeDasharray="5 6"
              opacity="0.55"
            />
            <g data-ih-ih-tile transform={`translate(${tx} ${ty})`}>
              <polygon points={hex(0, 0, 18)} fill={t.c} />
              <text
                y="5"
                textAnchor="middle"
                fill="white"
                fontSize="14"
                fontFamily="system-ui,sans-serif"
                fontWeight="600"
              >
                {t.g}
              </text>
            </g>
          </g>
        )
      })}
      <g data-ih-ih-core transform={`translate(${cx} ${cy})`}>
        <circle r="26" fill={`url(#${uid}-ic)`} opacity="0.95" />
        <circle r="10" fill="white" opacity="0.35" cx="-6" cy="-8" />
      </g>
    </g>
  )
}

function SolutionsScene({ uid }: { uid: string }) {
  const cx = 240
  const cy = 88
  const net = [
    [0, -14],
    [12, -7],
    [12, 7],
    [0, 14],
    [-12, 7],
    [-12, -7],
  ]
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 0],
    [0, 3],
  ]
  return (
    <g data-ih-scene="solutions">
      <defs>
        <radialGradient id={`${uid}-sv`} cx="50%" cy="40%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="100%" stopColor={PAL.violet} />
        </radialGradient>
      </defs>
      <ellipse
        data-ih-sv-column
        cx={cx}
        cy={cy + 42}
        rx="22"
        ry="38"
        fill={PAL.violet}
        opacity="0.12"
      />
      <ellipse
        data-ih-sv-ring
        cx={cx}
        cy={cy}
        rx="78"
        ry="32"
        fill="none"
        stroke={PAL.liteTeal}
        strokeWidth="1.2"
        strokeDasharray="4 7"
        opacity="0.45"
        transform={`rotate(-8 ${cx} ${cy})`}
      />
      <ellipse
        data-ih-sv-ring
        cx={cx}
        cy={cy}
        rx="58"
        ry="24"
        fill="none"
        stroke={PAL.coral}
        strokeWidth="1.2"
        strokeDasharray="4 7"
        opacity="0.4"
        transform={`rotate(12 ${cx} ${cy})`}
      />
      <g data-ih-sv-orbit-a transform={`translate(${cx} ${cy})`}>
        <circle cx="78" cy="0" r="4" fill={PAL.coral} />
        <circle cx="-60" cy="8" r="3.5" fill={PAL.teal} />
      </g>
      <g data-ih-sv-orbit-b transform={`translate(${cx} ${cy})`}>
        <circle cx="58" cy="-4" r="3.5" fill={PAL.amber} />
        <circle cx="-48" cy="-6" r="3.5" fill={PAL.blue} />
      </g>
      <g data-ih-sv-core transform={`translate(${cx} ${cy})`}>
        <circle r="24" fill={`url(#${uid}-sv)`} />
        {edges.map(([a, b], i) => (
          <line
            key={i}
            data-ih-sv-net
            x1={net[a][0]}
            y1={net[a][1]}
            x2={net[b][0]}
            y2={net[b][1]}
            stroke="white"
            strokeWidth="1.2"
            opacity="0.85"
          />
        ))}
        {net.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="2.5" fill="white" />
        ))}
      </g>
    </g>
  )
}

function ServicesScene(_props: { uid: string }) {
  const x = 240
  const base = 138
  const layers = [
    { w: 88, h: 14, c: PAL.teal, y: 0 },
    { w: 76, h: 14, c: PAL.blue, y: -18 },
    { w: 64, h: 14, c: PAL.violet, y: -36 },
    { w: 52, h: 14, c: PAL.amber, y: -54 },
  ]
  return (
    <g data-ih-scene="services">
      <ellipse cx={x} cy={base + 6} rx="72" ry="10" fill={PAL.navy} opacity="0.08" />
      {layers.map((L, i) => (
        <g
          key={i}
          data-ih-sv-layer
          transform={`translate(${x} ${base + L.y})`}
        >
          <polygon
            points={`${-L.w / 2},0 0,${-L.h} ${L.w / 2},0 ${L.w / 2 - 10},8 ${-L.w / 2 + 10},8`}
            fill={L.c}
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1"
            opacity="0.95"
          />
        </g>
      ))}
      <g data-ih-sv-beacon transform={`translate(${x} ${base - 62})`}>
        <circle r="10" fill={PAL.amber} opacity="0.35" />
        <circle r="5" fill={PAL.softAmber} />
      </g>
      <rect data-ih-sv-block x="320" y="72" width="12" height="12" rx="2" fill={PAL.coral} opacity="0.85" />
      <rect data-ih-sv-block x="145" y="58" width="10" height="10" rx="2" fill={PAL.teal} opacity="0.8" />
    </g>
  )
}

function AboutScene(_props: { uid: string }) {
  return (
    <g data-ih-scene="about">
      <polygon
        data-ih-ab-hill
        points="60,150 160,95 260,130 380,88 460,150"
        fill={PAL.liteTeal}
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
        opacity="0.45"
      />
      <polygon
        data-ih-ab-hill
        points="100,152 220,105 340,125 420,150"
        fill={PAL.teal}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1"
        opacity="0.62"
      />
      <path
        data-ih-ab-path
        d="M 120 152 Q 200 118 248 108 T 320 92"
        fill="none"
        stroke={PAL.softAmber}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g data-ih-ab-flag transform="translate(318 88)">
        <line x1="0" y1="0" x2="0" y2="-22" stroke={PAL.navy} strokeWidth="1.5" />
        <path d="M 0 -22 L 16 -16 L 0 -10 Z" fill={PAL.coral} />
      </g>
      <circle
        data-ih-ab-sun
        cx="390"
        cy="52"
        r="18"
        fill={PAL.amber}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.5"
        opacity="0.92"
      />
    </g>
  )
}

function InsightsScene(_props: { uid: string }) {
  return (
    <g data-ih-scene="insights">
      <g opacity="0.35" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={160 + i * 20} y1="60" x2={160 + i * 20} y2="140" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1="160" y1={60 + i * 20} x2="320" y2={60 + i * 20} />
        ))}
      </g>
      <rect data-ih-in-card x="175" y="88" width="48" height="36" rx="4" fill="white" stroke="#dce5f2" />
      <rect data-ih-in-card x="250" y="78" width="48" height="46" rx="4" fill="white" stroke="#dce5f2" />
      <polyline
        points="182,108 198,100 214,112 230,104"
        fill="none"
        stroke={PAL.teal}
        strokeWidth="2"
      />
      <rect x="258" y="96" width="8" height="20" fill={PAL.violet} opacity="0.7" />
      <rect x="272" y="86" width="8" height="30" fill={PAL.blue} opacity="0.7" />
      <circle data-ih-in-lens cx="218" cy="118" r="22" fill="none" stroke={PAL.navy} strokeWidth="2.5" opacity="0.5" />
      <line x1="234" y1="134" x2="248" y2="148" stroke={PAL.navy} strokeWidth="2.5" opacity="0.5" />
      <circle data-ih-in-dot cx="200" cy="82" r="3.5" fill={PAL.coral} />
      <circle data-ih-in-dot cx="290" cy="92" r="3.5" fill={PAL.teal} />
    </g>
  )
}
