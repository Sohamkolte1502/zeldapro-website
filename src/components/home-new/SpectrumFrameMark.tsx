import { useId } from 'react'
import { CatalogIconSpectrum } from '../catalog/catalogIconSpectrum'

/** Corner mark — catalog spectrum stroke (Services / Solutions / Industries). */
export function SpectrumFrameMark({ className = '' }: { className?: string }) {
  const gradId = useId().replace(/:/g, '')

  return (
    <svg
      viewBox="0 0 72 72"
      className={className}
      aria-hidden
    >
      <defs>
        <CatalogIconSpectrum id={gradId} />
      </defs>
      <rect
        x="10"
        y="10"
        width="52"
        height="52"
        rx="12"
        fill="rgb(255 255 255 / 0.04)"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
      />
    </svg>
  )
}