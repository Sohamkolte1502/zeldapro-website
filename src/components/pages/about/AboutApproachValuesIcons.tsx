import { useId } from 'react'
import './about-approach-values-icons.css'

const STAIR_PATH =
  'M 20 128 L 20 108 L 50 108 L 50 88 L 80 88 L 80 68 L 110 68 L 110 48 L 140 48 L 140 28 L 170 28'

/** Forward along steps, then back to the start (smooth loop). */
const STAIR_ROUND_TRIP = `${STAIR_PATH} L 140 28 L 140 48 L 110 48 L 110 68 L 80 68 L 80 88 L 50 88 L 50 108 L 20 108 L 20 128`

const HEX_LOOP = 'M 16 25 L 42 10 L 68 25 L 68 59 L 42 74 L 16 59 L 16 25'

const STAIR_DASH_PATH =
  'M 20 116 L 20 96 L 50 96 L 50 76 L 80 76 L 80 56 L 110 56 L 110 36 L 140 36 L 140 16 L 170 16'

const APPROACH_NODES = [
  {
    cx: 20,
    cy: 108,
    label: 'DIS',
    labelX: 35,
    labelY: 122,
    labelAnchor: 'middle' as const,
  },
  {
    cx: 50,
    cy: 88,
    label: 'DES',
    labelX: 65,
    labelY: 102,
    labelAnchor: 'middle' as const,
  },
  {
    cx: 80,
    cy: 68,
    label: 'ENG',
    labelX: 88,
    labelY: 82,
    labelAnchor: 'start' as const,
  },
  {
    cx: 110,
    cy: 48,
    label: 'INT',
    labelX: 118,
    labelY: 62,
    labelAnchor: 'start' as const,
  },
  {
    cx: 140,
    cy: 28,
    label: 'EVO',
    labelX: 155,
    labelY: 42,
    labelAnchor: 'middle' as const,
  },
] as const

export function ApproachRisingStepsIcon() {
  const uid = useId().replace(/:/g, '')
  const stairMotionId = `${uid}-stair-motion`

  return (
    <svg
      className="about-approach-steps-svg about-dual-card__svg"
      viewBox="0 0 240 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Rising steps from discover through evolve"
    >
      <path id={stairMotionId} d={STAIR_ROUND_TRIP} fill="none" stroke="none" visibility="hidden" />
      <path className="about-av-stroke" d={STAIR_PATH} />
      <path className="about-av-dash-track" d={STAIR_DASH_PATH} />
      {APPROACH_NODES.map((node, index) => (
        <g key={node.label} className="about-av-node-wrap">
          {index === 4 ? (
            <circle
              className="about-av-pulse-ring"
              cx={node.cx}
              cy={node.cy}
              r="7"
            />
          ) : null}
          <circle className="about-av-node" cx={node.cx} cy={node.cy} r="4.5" />
          <text
            className="about-av-label"
            x={node.labelX}
            y={node.labelY}
            textAnchor={node.labelAnchor}
          >
            {node.label}
          </text>
        </g>
      ))}
      <circle className="about-av-travel-dot about-av-travel-dot--motion" r="3.5" cx="20" cy="128">
        <animateMotion dur="10s" repeatCount="indefinite" calcMode="linear" rotate="auto">
          <mpath href={`#${stairMotionId}`} />
        </animateMotion>
      </circle>
    </svg>
  )
}

function ValueIconTarget() {
  return (
    <svg
      className="about-values-icon-svg"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Business-led target"
    >
      <circle className="about-av-target-pulse" cx="42" cy="42" r="26" />
      <g transform="translate(42 42)">
        <g className="about-av-crosshair">
          <line className="about-av-violet-stroke" x1="0" y1="-34" x2="0" y2="-24" />
          <line className="about-av-violet-stroke" x1="0" y1="24" x2="0" y2="34" />
          <line className="about-av-violet-stroke" x1="-34" y1="0" x2="-24" y2="0" />
          <line className="about-av-violet-stroke" x1="24" y1="0" x2="34" y2="0" />
        </g>
      </g>
      <circle className="about-av-stroke" cx="42" cy="42" r="26" />
      <circle className="about-av-stroke" cx="42" cy="42" r="14" />
      <circle cx="42" cy="42" r="3.5" fill="#c2294f" />
    </svg>
  )
}

function ValueIconEngineering() {
  const uid = useId().replace(/:/g, '')
  const hexMotionId = `${uid}-hex-motion`

  return (
    <svg
      className="about-values-icon-svg"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Engineering hexagon and gear"
    >
      <path id={hexMotionId} d={HEX_LOOP} fill="none" stroke="none" visibility="hidden" />
      <polygon
        className="about-av-stroke"
        points="42,10 68,25 68,59 42,74 16,59 16,25"
      />
      <g transform="translate(42 42)">
        <g className="about-av-gear-spin">
          <circle className="about-av-stroke" cx="0" cy="0" r="11" />
          {Array.from({ length: 8 }, (_, i) => {
            const angle = (i * Math.PI) / 4
            const x1 = Math.cos(angle) * 11
            const y1 = Math.sin(angle) * 11
            const x2 = Math.cos(angle) * 16
            const y2 = Math.sin(angle) * 16
            return (
              <line
                key={i}
                className="about-av-stroke"
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
              />
            )
          })}
        </g>
      </g>
      <circle
        className="about-av-orbit-dot about-av-hex-accent-dot about-av-hex-accent-dot--static"
        cx="16"
        cy="25"
        r="2.5"
      />
      <circle
        className="about-av-orbit-dot about-av-hex-accent-dot about-av-hex-accent-dot--motion"
        r="2.5"
        cx="16"
        cy="25"
      >
        <animateMotion dur="6s" repeatCount="indefinite" calcMode="linear" rotate="auto">
          <mpath href={`#${hexMotionId}`} />
        </animateMotion>
      </circle>
    </svg>
  )
}

function ValueIconResponsible() {
  return (
    <svg
      className="about-values-icon-svg"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Responsible shield with check"
    >
      <path
        className="about-av-stroke"
        d="M42 12 L62 22 V42 C62 54 52 64 42 70 C32 64 22 54 22 42 V22 Z"
      />
      <path className="about-av-check" d="M30 42 L38 50 L56 32" pathLength="1" />
    </svg>
  )
}

const VALUE_CAPTIONS = ['Business-led', 'Engineering', 'Responsible'] as const

export function CoreValuesIconsRow() {
  const icons = [
    <ValueIconTarget key="target" />,
    <ValueIconEngineering key="engineering" />,
    <ValueIconResponsible key="responsible" />,
  ]

  return (
    <div className="about-values-icons" role="presentation">
      {icons.map((icon, index) => (
        <div key={VALUE_CAPTIONS[index]} className="about-values-icon-col">
          {icon}
          <p className="about-values-icon-caption">{VALUE_CAPTIONS[index]}</p>
        </div>
      ))}
    </div>
  )
}