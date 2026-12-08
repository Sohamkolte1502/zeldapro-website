import { useId } from 'react'

/** Exact services split-hero art (404×474). Theme stops use CSS variables where they match. */
export function ServicesHeroIllustration() {
  const uid = useId().replace(/:/g, '')

  return (
    <svg
      className="catalog-split-hero__svg"
      viewBox="0 0 404 474"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1245" />
          <stop offset="0.45" stopColor="#1B2F9A" />
          <stop offset="0.85" stopColor="#4F5CF0" />
          <stop offset="1" stopColor="var(--zp-cta-violet, #7A62F0)" />
        </linearGradient>
        <radialGradient id={`${uid}-sp`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-gl`}>
          <stop offset="0" stopColor="#FF8FA3" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FF8FA3" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${uid}-dt`} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="13" r="1.2" fill="#fff" opacity="0.18" />
        </pattern>
      </defs>
      <rect width="404" height="474" fill={`url(#${uid}-bg)`} />
      <rect width="404" height="474" fill={`url(#${uid}-dt)`} />
      <circle
        cx="202"
        cy="250"
        r="170"
        fill="none"
        stroke="#8FB0FF"
        strokeWidth="1.2"
        strokeDasharray="3 6"
        opacity="0.45"
      />
      <circle
        cx="202"
        cy="250"
        r="120"
        fill="none"
        stroke="#8FB0FF"
        strokeWidth="1.2"
        strokeDasharray="3 6"
        opacity="0.3"
      />
      <circle
        className="catalog-split-hero__glow"
        cx="60"
        cy="70"
        r="12"
        fill={`url(#${uid}-sp)`}
        opacity="0.5"
      />
      <circle
        className="catalog-split-hero__glow"
        cx="340"
        cy="95"
        r="14"
        fill={`url(#${uid}-sp)`}
        opacity="0.5"
      />
      <circle
        className="catalog-split-hero__glow"
        cx="48"
        cy="300"
        r="10"
        fill={`url(#${uid}-sp)`}
        opacity="0.4"
      />
      <circle
        className="catalog-split-hero__glow"
        cx="350"
        cy="330"
        r="12"
        fill={`url(#${uid}-sp)`}
        opacity="0.4"
      />
      <circle
        className="catalog-split-hero__glow"
        cx="300"
        cy="40"
        r="6"
        fill={`url(#${uid}-sp)`}
        opacity="0.5"
      />
      <circle
        className="catalog-split-hero__glow"
        cx="110"
        cy="150"
        r="5"
        fill={`url(#${uid}-sp)`}
        opacity="0.45"
      />
      <ellipse cx="202" cy="438" rx="150" ry="26" fill={`url(#${uid}-gl)`} />
      <g id="slab-bottom">
        <path
          d="M92 380 L202 435 L202 451 L92 396Z"
          fill="var(--zp-cta-mid, #2442C0)"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M312 380 L202 435 L202 451 L312 396Z"
          fill="#1B2F9A"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M92 380 L202 325 L312 380 L202 435Z"
          fill="var(--zp-cta-violet, #7A62F0)"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M147 380 L202 352 L257 380 L202 408Z"
          fill="#B8BEFF"
          stroke="#0F1E5C"
          strokeWidth="1"
          opacity="0.9"
        />
      </g>
      <path d="M202 301 V325" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 4" />
      <circle cx="202" cy="313" r="5" fill="#FF8FA3" />
      <g id="slab-middle">
        <path
          d="M112 240 L202 285 L202 301 L112 256Z"
          fill="#4F5CF0"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M292 240 L202 285 L202 301 L292 256Z"
          fill="var(--zp-cta-mid, #2442C0)"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M112 240 L202 195 L292 240 L202 285Z"
          fill="#8F9BFF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M157 240 L202 218 L247 240 L202 262Z"
          fill="#D9DEFF"
          stroke="#0F1E5C"
          strokeWidth="1"
          opacity="0.9"
        />
      </g>
      <path d="M202 161 V195" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 4" />
      <circle cx="202" cy="178" r="5" fill="#fff" />
      <g id="slab-top">
        <path
          d="M132 110 L202 145 L202 161 L132 126Z"
          fill="#B9C3FF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M272 110 L202 145 L202 161 L272 126Z"
          fill="#8F9BFF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M132 110 L202 75 L272 110 L202 145Z"
          fill="#E6E9FF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M167 110 L202 92 L237 110 L202 128Z"
          fill="#FFFFFF"
          stroke="#0F1E5C"
          strokeWidth="1"
          opacity="0.9"
        />
        <circle cx="202" cy="104" r="26" fill={`url(#${uid}-sp)`} opacity="0.8" />
        <circle cx="202" cy="106" r="8" fill="#FF8FA3" stroke="#0F1E5C" strokeWidth="1.2" />
      </g>
      <g id="cube-left">
        <path
          d="M50 205 L66 213 L66 225 L50 217Z"
          fill="#8FB0FF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M82 205 L66 213 L66 225 L82 217Z"
          fill="#5B7CF0"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M50 205 L66 197 L82 205 L66 213Z"
          fill="#C9D2FF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
      <g id="cube-right">
        <path
          d="M326 282 L342 290 L342 302 L326 294Z"
          fill="#FF8FA3"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M358 282 L342 290 L342 302 L358 294Z"
          fill="#E0607A"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M326 282 L342 274 L358 282 L342 290Z"
          fill="#FFB8C6"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
      <g id="cube-top">
        <path
          d="M306 150 L318 156 L318 165 L306 159Z"
          fill="#C9D2FF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M330 150 L318 156 L318 165 L330 159Z"
          fill="#8F9BFF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M306 150 L318 144 L330 150 L318 156Z"
          fill="#FFFFFF"
          stroke="#0F1E5C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}