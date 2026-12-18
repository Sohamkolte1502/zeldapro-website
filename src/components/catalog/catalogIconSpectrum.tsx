type CatalogIconSpectrumProps = {
  id: string
  /** Icon viewBox width (gradient runs left → right across the icon). */
  span?: number
}

/** CTA spectrum — same stops as Services / AI Solutions / Industries card icons. */
export function CatalogIconSpectrum({ id, span = 80 }: CatalogIconSpectrumProps) {
  const mid = span / 2
  return (
    <linearGradient
      id={id}
      x1="0"
      y1={mid}
      x2={span}
      y2={mid}
      gradientUnits="userSpaceOnUse"
    >
      <stop offset="0%" stopColor="#4f5cf0" />
      <stop offset="24%" stopColor="#7a62f0" />
      <stop offset="42%" stopColor="#b8509a" />
      <stop offset="62%" stopColor="#c23d58" />
      <stop offset="82%" stopColor="#b83652" />
      <stop offset="100%" stopColor="#962839" />
    </linearGradient>
  )
}