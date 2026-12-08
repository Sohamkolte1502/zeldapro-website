import { useId } from 'react'
import { CatalogIconSpectrum } from '../catalog/catalogIconSpectrum'

type OutcomeIllustrationProps = {
  index: number
  className?: string
}

export function OutcomeIllustration({ index, className = '' }: OutcomeIllustrationProps) {
  const gradId = useId().replace(/:/g, '')
  const stroke = `url(#${gradId})`
  const common = `hn-outcome-draw ${className}`

  const svgClass = 'mx-auto h-24 w-full max-w-[7.5rem]'

  if (index === 0) {
    return (
      <svg viewBox="0 0 120 100" className={svgClass} aria-hidden>
        <defs>
          <CatalogIconSpectrum id={gradId} />
        </defs>
        <g data-hn-outcome-draw fill="none" stroke={stroke} strokeWidth="1.5" className={common}>
          <line data-hn-outcome-stroke x1="20" y1="80" x2="100" y2="20" />
          <line data-hn-outcome-stroke x1="20" y1="60" x2="80" y2="25" />
          <line data-hn-outcome-stroke x1="35" y1="85" x2="95" y2="45" />
          <circle cx="20" cy="80" r="3" fill={stroke} stroke="none" />
          <circle cx="60" cy="48" r="3" fill={stroke} stroke="none" />
          <circle cx="100" cy="20" r="3" fill={stroke} stroke="none" />
        </g>
      </svg>
    )
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 120 100" className={svgClass} aria-hidden>
        <defs>
          <CatalogIconSpectrum id={gradId} />
        </defs>
        <g data-hn-outcome-draw fill="none" stroke={stroke} strokeWidth="1.5" className={common}>
          <path data-hn-outcome-stroke d="M40 18 L88 38 L72 82 L28 62 Z" />
          <path data-hn-outcome-stroke d="M48 30 L76 42" opacity="0.7" />
          <path data-hn-outcome-stroke d="M44 52 L68 64" opacity="0.7" />
          <circle data-hn-outcome-stroke cx="60" cy="50" r="14" strokeDasharray="4 6" className="hn-dash" />
        </g>
      </svg>
    )
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 120 100" className={svgClass} aria-hidden>
        <defs>
          <CatalogIconSpectrum id={gradId} />
        </defs>
        <g data-hn-outcome-draw fill="none" stroke={stroke} strokeWidth="1.5" className={common}>
          <path data-hn-outcome-stroke d="M34 70 L60 30 L86 70 L60 84 Z" strokeDasharray="140" pathLength="140" />
          <path data-hn-outcome-stroke d="M60 30 L72 54 L48 54 Z" opacity="0.85" />
          <line data-hn-outcome-stroke x1="60" y1="84" x2="60" y2="92" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 120 100" className={svgClass} aria-hidden>
      <defs>
        <CatalogIconSpectrum id={gradId} />
      </defs>
      <g data-hn-outcome-draw fill="none" stroke={stroke} strokeWidth="1.5" className={common}>
        <ellipse data-hn-outcome-stroke cx="60" cy="50" rx="34" ry="22" />
        <ellipse data-hn-outcome-stroke cx="60" cy="50" rx="22" ry="34" strokeDasharray="5 7" className="hn-dash" />
        <circle cx="60" cy="50" r="6" fill={stroke} stroke="none" />
      </g>
    </svg>
  )
}