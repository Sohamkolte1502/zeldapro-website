import { useId } from 'react'

type HnGrainOverlayProps = {
  className?: string
}

export function HnGrainOverlay({ className = '' }: HnGrainOverlayProps) {
  const id = useId().replace(/:/g, '')
  const filterId = `hn-grain-${id}`

  return (
    <svg
      className={`hn-panel-grain pointer-events-none absolute inset-0 h-full w-full ${className}`}
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="4" stitchTiles="stitch" result="n" />
          <feColorMatrix type="saturate" values="0" in="n" />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} className="hn-panel-grain__layer" />
    </svg>
  )
}