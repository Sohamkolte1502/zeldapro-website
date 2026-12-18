/**
 * Phone hero backdrop — matches desktop composition: sun top-right, hills bottom,
 * turbines on the ridge beside the action row (right side).
 */
const SUN = { x: 368, y: 64 }
const TURBINES = [
  { x: 248, hub: 318, base: 378, span: 16, spin: 'a' },
  { x: 312, hub: 328, base: 382, span: 13, spin: 'b' },
  { x: 372, hub: 308, base: 378, span: 18, spin: 'c' },
] as const

type HeroSceneMobileProps = {
  heroIntroIllust?: boolean
}

export function HeroSceneMobile({ heroIntroIllust = false }: HeroSceneMobileProps) {
  return (
    <div
      className="hn-scene-mobile"
      {...(heroIntroIllust ? { 'data-hero': 'illust' as const } : {})}
      aria-hidden
    >
      <svg
        className="hn-scene-mobile__svg"
        viewBox="0 0 400 420"
        preserveAspectRatio="xMaxYMax slice"
      >
        <g className="hn-scene-mobile__stars" fill="#C9D6FF">
          <circle className="hn-scene-mobile__star" cx="52" cy="48" r="1.4" />
          <circle className="hn-scene-mobile__star hn-scene-mobile__star--b" cx="128" cy="72" r="1.1" />
          <circle className="hn-scene-mobile__star hn-scene-mobile__star--c" cx="88" cy="28" r="1.5" />
          <circle className="hn-scene-mobile__star" cx="196" cy="56" r="1" />
          <circle className="hn-scene-mobile__star hn-scene-mobile__star--b" cx="280" cy="36" r="1.3" />
        </g>

        <g transform={`translate(${SUN.x} ${SUN.y})`}>
          <g className="hn-scene-mobile__sun">
            <ellipse cx="0" cy="0" rx="30" ry="28" fill="#E6DCC0" opacity="0.32" />
            <g className="hn-scene-mobile__ring">
              <circle
                r="24"
                fill="none"
                stroke="#FFE8A3"
                strokeWidth="1.25"
                strokeDasharray="4 5"
              />
            </g>
            <circle r="13" fill="#F0B429" />
            <circle r="5" fill="#FFF6D6" />
          </g>
        </g>

        <g className="hn-scene-mobile__beams" fill="none" stroke="#FFE8A3" strokeWidth="1.05">
          {TURBINES.map((t, i) => (
            <line
              key={t.x}
              className={`hn-scene-mobile__beam${i > 0 ? ` hn-scene-mobile__beam--${String.fromCharCode(97 + i)}` : ''}`}
              x1={SUN.x}
              y1={SUN.y}
              x2={t.x}
              y2={t.hub}
            />
          ))}
        </g>

        <defs>
          <linearGradient id="hn-mobile-horizon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eb7b9f" stopOpacity="0" />
            <stop offset="55%" stopColor="#da79ae" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#ab72d6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          x="-60"
          y="332"
          width="520"
          height="56"
          fill="url(#hn-mobile-horizon)"
          opacity="0.92"
        />

        <polygon
          points="-60,368 50,356 130,370 210,354 290,368 370,356 460,364 460,440 -60,440"
          fill="#7A7D85"
        />

        {TURBINES.map((tower) => (
          <g key={tower.x} className="hn-scene-mobile__turbine">
            <line
              x1={tower.x}
              y1={tower.hub}
              x2={tower.x}
              y2={tower.base}
              stroke="#C5D0E6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <g transform={`translate(${tower.x} ${tower.hub})`}>
              <g className={`hn-scene-mobile__rotor hn-scene-mobile__rotor--${tower.spin}`}>
                {[0, 120, 240].map((deg) => (
                  <path
                    key={deg}
                    transform={`rotate(${deg})`}
                    d={`M -2 0 Q -1.2 ${-tower.span * 0.55} 0 ${-tower.span} Q 1.2 ${-tower.span * 0.55} 2 0 Z`}
                    fill="#F4F7FC"
                    stroke="#C5D0E6"
                    strokeWidth="0.45"
                  />
                ))}
              </g>
              <circle r="3.6" fill="#E11D2E" />
              <circle r="1.4" fill="#FFFFFF" />
            </g>
          </g>
        ))}

        <polygon
          points="-60,396 70,384 160,400 250,386 340,402 430,390 460,398 460,440 -60,440"
          fill="#529A90"
        />
        <polygon
          points="-60,416 100,406 200,422 300,408 400,418 460,412 460,440 -60,440"
          fill="#13666B"
        />
      </svg>
    </div>
  )
}