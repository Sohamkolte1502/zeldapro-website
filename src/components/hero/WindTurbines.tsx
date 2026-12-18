import clsx from 'clsx'
import { HERO_WIND_TURBINES, type WindTurbineSpec } from './windTurbineUtils'

function WindTurbine({ tower }: { tower: WindTurbineSpec }) {
  const { centerX, hubY, base, bladeSpan, introClass, hideMobile } = tower
  const poleW = 2.5

  return (
    <g
      className={clsx(
        'hn-hero-intro-tower wt-turbine',
        introClass,
        hideMobile && 'hn-hero-shape--hide-mobile',
      )}
      aria-hidden
    >
      <line
        x1={centerX}
        y1={hubY}
        x2={centerX}
        y2={base}
        stroke="#C5D0E6"
        strokeWidth={poleW}
        strokeLinecap="round"
        opacity="0.9"
      />
      <g className="wt-nacelle" transform={`translate(${centerX} ${hubY})`}>
        <ellipse cx="0" cy="0" rx="9" ry="6" fill="#E8EDF7" opacity="0.95" />
        <g className="wt-rotor">
          {[0, 120, 240].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <path
                d={`M -3 0 Q -2 ${-bladeSpan * 0.55} 0 ${-bladeSpan} Q 2 ${-bladeSpan * 0.55} 3 0 Z`}
                fill="#F4F7FC"
                stroke="#C5D0E6"
                strokeWidth="0.6"
              />
            </g>
          ))}
        </g>
        <circle className="hn-hero-beacon wt-hub" r="5.5" fill="#E11D2E" />
        <circle r="2.2" fill="#FFFFFF" />
      </g>
    </g>
  )
}

export function WindTurbines() {
  return (
    <>
      {HERO_WIND_TURBINES.map((tower) => (
        <WindTurbine key={tower.introClass} tower={tower} />
      ))}
    </>
  )
}