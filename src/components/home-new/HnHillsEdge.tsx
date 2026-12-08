import clsx from 'clsx'

type HnHillsEdgeProps = {
  className?: string
}

export function HnHillsEdge({ className }: HnHillsEdgeProps) {
  return (
    <svg
      className={clsx('hn-hills-edge pointer-events-none absolute inset-x-0 bottom-0 h-[5.5rem] w-full sm:h-28', className)}
      preserveAspectRatio="none"
      viewBox="0 0 1440 120"
      aria-hidden
    >
      <polygon
        points="0,72 180,48 380,58 620,40 900,52 1180,42 1440,56 1440,120 0,120"
        fill="#666A74"
        opacity="0.55"
      />
      <polygon
        points="0,88 220,68 480,78 720,62 1020,74 1320,64 1440,72 1440,120 0,120"
        fill="#3F877E"
        opacity="0.42"
      />
      <polygon
        points="0,102 160,90 400,96 680,84 980,94 1280,86 1440,92 1440,120 0,120"
        fill="#13666B"
        opacity="0.92"
      />
    </svg>
  )
}