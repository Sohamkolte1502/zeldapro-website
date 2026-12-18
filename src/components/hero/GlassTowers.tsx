import clsx from 'clsx'
import { useId } from 'react'
import {
  HERO_GLASS_TOWERS,
  type GlassTowerSpec,
  scaleX,
  scaleY,
  windowStyle,
} from './glassTowerUtils'

type GlassTowerProps = {
  tower: GlassTowerSpec
}

export function GlassTower({ tower }: GlassTowerProps) {
  const haloId = useId().replace(/:/g, '')
  const {
    centerX,
    top,
    base,
    width: w,
    steppedCap,
    introClass,
    beaconClass,
    hideMobile,
    towerIndex,
  } = tower

  const depth = scaleX(6)
  const drop = scaleY(3)
  const left = centerX - w / 2
  const frontH = base - top
  const edge = scaleX(2)
  const padX = scaleX(6)
  const colStep = scaleX(7)
  const rowGap = scaleY(9)
  const winW = scaleX(3)
  const winH = scaleY(3.5)
  const winRx = scaleX(0.5)
  const cols = Math.max(2, Math.floor((w - padX) / colStep))
  const rowStart = top + scaleY(7)
  const rowEnd = base - scaleY(10)
  const rows = Math.max(1, Math.floor((rowEnd - rowStart) / rowGap))

  const innerW = w - padX * 2
  const colOffset = cols > 1 ? (innerW - winW) / (cols - 1) : 0

  const windows: {
    x: number
    y: number
    key: string
    fill: string
    flicker: boolean
    delay: number
  }[] = []
  for (let row = 0; row < rows; row += 1) {
    const wy = rowStart + row * rowGap
    if (wy + winH > rowEnd) break
    for (let col = 0; col < cols; col += 1) {
      const wx = left + padX + col * colOffset
      const style = windowStyle(towerIndex, row, col)
      windows.push({
        x: wx,
        y: wy,
        key: `${row}-${col}`,
        fill: style.fill,
        flicker: style.flicker,
        delay: style.delay,
      })
    }
  }

  const capW = scaleX(14)
  const capH = scaleY(14)
  const antennaH = scaleY(11)
  const roofY = steppedCap ? top - capH : top

  return (
    <g
      className={clsx(
        'hn-hero-intro-tower gt-glass-tower',
        introClass,
        hideMobile && 'hn-hero-shape--hide-mobile',
      )}
      aria-hidden
    >
      <defs>
        <radialGradient id={`${haloId}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <polygon
        points={`${left + w},${base} ${left + w + depth},${base + drop} ${left + w + depth},${top + drop} ${left + w},${top}`}
        fill="#1F3AAE"
      />
      <polygon
        points={`${left},${top} ${left + w},${top} ${left + w + depth},${top + drop} ${left + depth},${top + drop}`}
        fill="#3E56E6"
      />
      {steppedCap ? (
        <rect x={centerX - capW / 2} y={top - capH} width={capW} height={capH} fill="#3E56E6" />
      ) : null}
      <rect x={left} y={top} width={w} height={frontH} fill="#0B1F5C" />
      <rect x={left} y={top} width={edge} height={frontH} fill="#14308F" />

      {windows.map((win) => (
        <rect
          key={win.key}
          x={win.x}
          y={win.y}
          width={winW}
          height={winH}
          rx={winRx}
          fill={win.fill}
          className={win.flicker ? 'gt-window--flicker' : undefined}
          style={win.flicker ? { animationDelay: `${win.delay}s` } : undefined}
        />
      ))}

      <g transform={`translate(${centerX} ${roofY})`}>
        <line x1="0" y1="0" x2="0" y2={-antennaH} stroke="#9FB1DE" strokeWidth={scaleX(1.2)} />
        <g
          className={clsx('hn-hero-beacon gt-beacon', beaconClass)}
          transform={`translate(0 ${-antennaH})`}
        >
          <circle className="gt-beacon-halo" r={scaleX(9)} fill={`url(#${haloId}-halo)`} />
          <circle r={scaleX(3.6)} fill="#E11D2E" />
          <circle r={scaleX(1.4)} fill="#FFFFFF" />
        </g>
      </g>
    </g>
  )
}

export function GlassTowers() {
  return (
    <>
      {HERO_GLASS_TOWERS.map((tower) => (
        <GlassTower key={tower.introClass} tower={tower} />
      ))}
    </>
  )
}