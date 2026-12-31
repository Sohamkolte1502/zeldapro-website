const svgClass = 'block h-full w-full'

type ChallengeIllusProps = {
  strokeId?: string
}

export function ChallengeIllusPilots({ strokeId = 'zi-s-blue' }: ChallengeIllusProps) {
  const accent = `url(#${strokeId})`
  return (
    <svg viewBox="0 0 380 228" className={svgClass} aria-hidden>
      <ellipse
        cx="190"
        cy="114"
        rx="150"
        ry="62"
        transform="rotate(-12 190 114)"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <path
        d="M40 170 C100 172 130 96 190 102"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M190 102 C250 108 270 66 320 70"
        fill="none"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      <circle cx="40" cy="170" r="6" fill="url(#zi-f)" stroke={accent} strokeWidth="2" />
      <circle
        cx="320"
        cy="70"
        r="20"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <path d="M320 60 L330 70 L320 80 L310 70Z" fill="none" stroke="#9AA2B8" strokeWidth="2" />
      <path
        d="M170 112 L206 92 L194 118 L186 112Z"
        fill="url(#zi-f)"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="84" y="62" width="12" height="9" rx="3" fill="none" stroke="#9AA2B8" strokeWidth="2" />
      <path d="M300 176 l6 -8 l6 8 l-6 8z" fill="none" stroke="#9AA2B8" strokeWidth="2" />
    </svg>
  )
}

export function ChallengeIllusSystems({ strokeId = 'zi-s-blue' }: ChallengeIllusProps) {
  const accent = `url(#${strokeId})`
  return (
    <svg viewBox="0 0 380 228" className={svgClass} aria-hidden>
      <path d="M0 36 H380 M0 192 H380" stroke="#9AA2B8" strokeWidth="2" strokeDasharray="3 4" fill="none" />
      <circle
        cx="76"
        cy="114"
        r="32"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <circle
        cx="190"
        cy="114"
        r="48"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <circle
        cx="304"
        cy="114"
        r="32"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <path d="M110 114 H138 M242 114 H270" stroke="#9AA2B8" strokeWidth="2" strokeDasharray="3 4" />
      <path
        d="M76 98 L90 114 L76 130 L62 114Z"
        fill="url(#zi-f)"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M190 90 L210 102 L210 126 L190 138 L170 126 L170 102Z"
        fill="url(#zi-f)"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M170 102 L190 114 L210 102 M190 114 V138"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="304" cy="114" r="13" fill="none" stroke={accent} strokeWidth="2" />
      <circle cx="304" cy="114" r="4" fill="url(#zi-f)" stroke={accent} strokeWidth="2" />
    </svg>
  )
}

export function ChallengeIllusControls({ strokeId = 'zi-s-blue' }: ChallengeIllusProps) {
  const accent = `url(#${strokeId})`
  return (
    <svg viewBox="0 0 380 228" className={svgClass} aria-hidden>
      <path d="M20 160 H360" stroke="#9AA2B8" strokeWidth="2" strokeDasharray="3 4" fill="none" />
      <rect x="46" y="124" width="40" height="36" rx="3" fill="url(#zi-f)" stroke={accent} strokeWidth="2" />
      <rect x="104" y="100" width="40" height="60" rx="3" fill="url(#zi-f)" stroke={accent} strokeWidth="2" />
      <rect x="162" y="72" width="40" height="88" rx="3" fill="url(#zi-f)" stroke={accent} strokeWidth="2" />
      <circle
        cx="300"
        cy="102"
        r="46"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <path
        d="M300 76 L322 85 V106 C322 120 312 128 300 133 C288 128 278 120 278 106 V85Z"
        fill="url(#zi-f)"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M290 104 L298 112 L312 96"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M270 128 C240 150 225 132 208 112"
        fill="none"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
      />
      <path d="M214 108 L206 112 L210 121" fill="none" stroke="#9AA2B8" strokeWidth="2" />
      <path d="M30 60 l6 -8 l6 8 l-6 8z" fill="none" stroke="#9AA2B8" strokeWidth="2" />
    </svg>
  )
}

export function ChallengeIllusAdoption({ strokeId = 'zi-s-blue' }: ChallengeIllusProps) {
  const accent = `url(#${strokeId})`
  return (
    <svg viewBox="0 0 380 228" className={svgClass} aria-hidden>
      <circle
        cx="170"
        cy="114"
        r="84"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <circle
        cx="170"
        cy="114"
        r="56"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <circle cx="170" cy="100" r="15" fill="url(#zi-f)" stroke={accent} strokeWidth="2" />
      <path
        d="M142 142 C142 122 198 122 198 142Z"
        fill="url(#zi-f)"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M226 110 C250 96 262 90 284 82"
        stroke="#9AA2B8"
        strokeWidth="2"
        strokeDasharray="3 4"
        fill="none"
      />
      <g transform="translate(300 70)">
        <path
          d="M0 -26 L24 -13 V13 L0 26 L-24 13 V-13Z"
          fill="url(#zi-f)"
          stroke={accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M-24 -13 L0 0 L24 -13 M0 0 V26"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="-13" r="2.4" fill="#B51F3B" />
        <circle cx="-11" cy="7" r="2.4" fill="#B51F3B" />
        <circle cx="11" cy="7" r="2.4" fill="#B51F3B" />
      </g>
      <path d="M60 176 l6 -8 l6 8 l-6 8z" fill="none" stroke="#9AA2B8" strokeWidth="2" />
      <rect x="316" y="168" width="12" height="9" rx="3" fill="none" stroke="#9AA2B8" strokeWidth="2" />
    </svg>
  )
}
