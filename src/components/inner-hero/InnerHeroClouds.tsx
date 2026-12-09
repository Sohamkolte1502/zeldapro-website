import { useId } from 'react'

/** Soft cumulus tuned for dark closing gradient — not flat white. */
function CloudCluster({
  x,
  y,
  drift,
  flip,
  scale = 1,
}: {
  x: number
  y: number
  drift: 'a' | 'b' | 'c'
  flip?: boolean
  scale?: number
}) {
  const s = scale
  return (
    <g
      className={`ih-cloud-drift ih-cloud-drift--${drift}`}
      transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}
    >
      <ellipse cx={0} cy={10} rx={38 * s} ry={11 * s} className="ih-cloud-base" />
      <circle cx={-14 * s} cy={-4 * s} r={11 * s} className="ih-cloud-puff" />
      <circle cx={4 * s} cy={-8 * s} r={14 * s} className="ih-cloud-puff" />
      <circle cx={20 * s} cy={-2 * s} r={9 * s} className="ih-cloud-puff" />
    </g>
  )
}

export function InnerHeroClouds() {
  const uid = useId().replace(/:/g, '')

  return (
    <g aria-hidden className="ih-cloud-layer">
      <defs>
        <filter id={`${uid}-cloud-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#081433" floodOpacity="0.35" />
        </filter>
      </defs>
      <g filter={`url(#${uid}-cloud-glow)`}>
        <CloudCluster x={52} y={48} drift="a" scale={1} />
        <CloudCluster x={428} y={42} drift="b" scale={0.9} flip />
        <CloudCluster x={390} y={58} drift="c" scale={0.68} />
      </g>
    </g>
  )
}

export function ContactHeroCloud({
  x,
  y,
  drift,
}: {
  x: number
  y: number
  drift: 'a' | 'b' | 'c'
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`ih-contact-cloud ih-contact-cloud--${drift}`}>
        <ellipse cx={0} cy={8} rx={34} ry={8} className="ih-cloud-base" />
        <circle cx={-12} cy={-6} r={10} className="ih-cloud-puff" />
        <circle cx={6} cy={-9} r={13} className="ih-cloud-puff" />
        <circle cx={22} cy={-3} r={8} className="ih-cloud-puff" />
      </g>
    </g>
  )
}