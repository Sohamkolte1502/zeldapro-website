import { useId } from 'react'

/** Cyera template — node network (saved_resource #2). Fills split hero art panel. */
export function SolutionsHeroIllustration() {
  const uid = useId().replace(/:/g, '')

  return (
    <svg
      className="catalog-split-hero__svg"
      viewBox="0 0 300 380"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${uid}-zaBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1050" />
          <stop offset="0.5" stopColor="#2B3BD0" />
          <stop offset="1" stopColor="var(--zp-cta-violet, #7A62F0)" />
        </linearGradient>
        <pattern id={`${uid}-zaDots`} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="1" fill="#fff" opacity="0.2" />
        </pattern>
        <radialGradient id={`${uid}-zaGlow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FF8AA8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FF8AA8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="380" fill={`url(#${uid}-zaBg)`} />
      <rect width="300" height="380" fill={`url(#${uid}-zaDots)`} />
      <ellipse cx="150" cy="352" rx="120" ry="22" fill={`url(#${uid}-zaGlow)`} />
      <g stroke="#fff" strokeWidth="1" opacity="0.4" fill="none">
        <line x1="150" y1="170" x2="220" y2="170" />
        <line x1="150" y1="170" x2="185" y2="230.6" />
        <line x1="150" y1="170" x2="115" y2="230.6" />
        <line x1="150" y1="170" x2="80" y2="170" />
        <line x1="150" y1="170" x2="115" y2="109.4" />
        <line x1="150" y1="170" x2="185" y2="109.4" />
        <line x1="220" y1="170" x2="253.9" y2="110" />
        <line x1="220" y1="170" x2="253.9" y2="230" />
        <line x1="185" y1="230.6" x2="253.9" y2="230" />
        <line x1="185" y1="230.6" x2="150" y2="290" />
        <line x1="115" y1="230.6" x2="150" y2="290" />
        <line x1="115" y1="230.6" x2="46.1" y2="230" />
        <line x1="80" y1="170" x2="46.1" y2="230" />
        <line x1="80" y1="170" x2="46.1" y2="110" />
        <line x1="115" y1="109.4" x2="46.1" y2="110" />
        <line x1="115" y1="109.4" x2="150" y2="50" />
        <line x1="185" y1="109.4" x2="150" y2="50" />
        <line x1="185" y1="109.4" x2="253.9" y2="110" />
      </g>
      <g fill="#fff">
        <circle className="sol-za-tw sol-za-tw--a" cx="220" cy="170" r="5" />
        <circle className="sol-za-tw sol-za-tw--b" cx="185" cy="230.6" r="5" />
        <circle className="sol-za-tw sol-za-tw--c" cx="115" cy="230.6" r="5" />
        <circle className="sol-za-tw sol-za-tw--a" cx="80" cy="170" r="5" />
        <circle className="sol-za-tw sol-za-tw--b" cx="115" cy="109.4" r="5" />
        <circle className="sol-za-tw sol-za-tw--c" cx="185" cy="109.4" r="5" />
        <circle cx="253.9" cy="230" r="3.5" />
        <circle cx="150" cy="290" r="3.5" />
        <circle cx="46.1" cy="230" r="3.5" />
        <circle cx="46.1" cy="110" r="3.5" />
        <circle cx="150" cy="50" r="3.5" />
        <circle cx="253.9" cy="110" r="3.5" />
      </g>
      <circle className="sol-za-pl" cx="150" cy="170" r="26" fill="#FF8AA8" />
      <circle cx="150" cy="170" r="12" fill="#E11D2E" />
      <circle cx="150" cy="170" r="4.5" fill="#fff" />
    </svg>
  )
}