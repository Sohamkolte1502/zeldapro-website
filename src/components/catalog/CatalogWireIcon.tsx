import clsx from 'clsx'
import { useId } from 'react'
import { CatalogIconSpectrum } from './catalogIconSpectrum'

const VARIANTS = ['cube', 'globe', 'radar', 'funnel', 'layers', 'orbit'] as const

type Variant = (typeof VARIANTS)[number]

function variantForIndex(index: number): Variant {
  return VARIANTS[index % VARIANTS.length]
}

export function CatalogWireIcon({
  index,
  className,
}: {
  index: number
  className?: string
}) {
  const variant = variantForIndex(index)
  const gradId = useId().replace(/:/g, '')

  return (
    <svg
      viewBox="0 0 80 80"
      className={clsx(
        'catalog-wire-icon h-[4.5rem] w-[4.5rem] shrink-0 sm:h-20 sm:w-20',
        className,
      )}
      aria-hidden
    >
      <defs>
        <CatalogIconSpectrum id={gradId} />
      </defs>
      <g
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.25"
        data-zp-icon-accent
      >
        {variant === 'cube' && (
          <>
            <path d="M40 14 L62 28 L62 56 L40 70 L18 56 L18 28 Z" />
            <path d="M40 14 L40 42 L62 56" opacity="0.65" />
            <path d="M40 42 L18 56" opacity="0.65" />
          </>
        )}
        {variant === 'globe' && (
          <>
            <ellipse cx="40" cy="40" rx="28" ry="28" />
            <ellipse cx="40" cy="40" rx="14" ry="28" />
            <path d="M12 40 H68" />
            <path d="M40 12 Q52 40 40 68 Q28 40 40 12" opacity="0.65" />
          </>
        )}
        {variant === 'radar' && (
          <>
            <circle cx="40" cy="40" r="28" />
            <circle cx="40" cy="40" r="18" opacity="0.75" />
            <circle cx="40" cy="40" r="8" opacity="0.55" />
            <line x1="40" y1="12" x2="40" y2="40" />
            <line x1="40" y1="40" x2="62" y2="52" />
          </>
        )}
        {variant === 'funnel' && (
          <>
            <path d="M22 18 H58 L48 62 H32 Z" />
            <path d="M28 30 H52" opacity="0.6" />
            <path d="M30 44 H50" opacity="0.6" />
            <circle cx="40" cy="40" r="3.5" fill={`url(#${gradId})`} stroke="none" />
            <circle cx="48" cy="36" r="2" fill={`url(#${gradId})`} stroke="none" />
          </>
        )}
        {variant === 'layers' && (
          <>
            <rect x="16" y="22" width="48" height="14" rx="4" />
            <rect x="20" y="36" width="40" height="14" rx="4" opacity="0.75" />
            <rect x="24" y="50" width="32" height="14" rx="4" opacity="0.55" />
          </>
        )}
        {variant === 'orbit' && (
          <>
            <circle cx="40" cy="40" r="10" />
            <ellipse cx="40" cy="40" rx="28" ry="12" strokeDasharray="5 7" />
            <ellipse cx="40" cy="40" rx="12" ry="28" strokeDasharray="5 7" opacity="0.7" />
            <circle cx="62" cy="40" r="3" fill={`url(#${gradId})`} stroke="none" />
          </>
        )}
      </g>
    </svg>
  )
}