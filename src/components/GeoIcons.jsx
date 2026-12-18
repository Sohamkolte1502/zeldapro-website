/**
 * Geometric line icons on a 160×160 grid. Use `stroke` &lt; 1 when scaling above 160px.
 * Set `--geo-bg` on a parent to match the section background (mask/cutout fills).
 */

import { useId } from 'react'
import { CatalogIconSpectrum } from './catalog/catalogIconSpectrum'

const VB = 160

function SvgRoot({ stroke, strokePaint, children, size, className, style }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${VB} ${VB}`}
      width={size}
      height={size}
      fill="none"
      stroke={strokePaint}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden
    >
      {children}
    </svg>
  )
}

function hexNest() {
  const r = 22
  const cx = 80
  const cy = 80
  const hex = (hx, hy, rad) => {
    const pts = []
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (60 * i - 30)
      pts.push(`${hx + rad * Math.cos(a)},${hy + rad * Math.sin(a)}`)
    }
    return pts.join(' ')
  }
  const positions = [
    [0, 0],
    [r * 1.732, 0],
    [r * 0.866, r * 1.5],
    [-r * 0.866, r * 1.5],
    [-r * 1.732, 0],
    [-r * 0.866, -r * 1.5],
    [r * 0.866, -r * 1.5],
  ]
  return (
    <>
      <polygon points={hex(cx, cy, r)} />
      {positions.map(([dx, dy]) => (
        <polygon
          key={`${dx}-${dy}`}
          points={hex(cx + dx, cy + dy, r * 0.55)}
          opacity="0.55"
        />
      ))}
    </>
  )
}

function orbit({ accent = 'currentColor' }) {
  return (
    <>
      <ellipse cx="80" cy="80" rx="52" ry="28" transform="rotate(-24 80 80)" />
      <ellipse cx="80" cy="80" rx="48" ry="22" transform="rotate(42 80 80)" opacity="0.65" />
      <circle cx="80" cy="80" r="10" />
      <circle cx="124" cy="58" r="4" fill={accent} stroke="none" />
      <circle cx="48" cy="102" r="3.5" fill={accent} stroke="none" opacity="0.7" />
    </>
  )
}

function layers() {
  return (
    <>
      <path d="M28 92 L80 68 L132 92 L80 116 Z" opacity="0.45" />
      <path d="M36 78 L80 58 L124 78 L80 98 Z" opacity="0.7" />
      <path d="M44 62 L80 46 L116 62 L80 78 Z" />
    </>
  )
}

function cube() {
  return (
    <>
      <path d="M48 98 V58 L80 42 L112 58 V98" />
      <path d="M80 42 L80 82" opacity="0.5" />
      <path d="M48 58 L80 74 L112 58" />
      <path d="M80 74 L80 114 L48 98" opacity="0.65" />
      <path d="M80 74 L112 58" />
      <path d="M80 114 L112 98 V58" opacity="0.65" />
    </>
  )
}

function radar() {
  return (
    <>
      <circle cx="80" cy="88" r="48" />
      <circle cx="80" cy="88" r="32" opacity="0.6" />
      <circle cx="80" cy="88" r="16" opacity="0.4" />
      <line x1="80" y1="88" x2="118" y2="52" />
      <path d="M80 40 L80 28 M106 46 L116 38 M54 46 L44 38" opacity="0.5" />
    </>
  )
}

function network() {
  return (
    <>
      <circle cx="80" cy="80" r="8" />
      <circle cx="40" cy="52" r="6" />
      <circle cx="120" cy="52" r="6" />
      <circle cx="36" cy="108" r="6" />
      <circle cx="124" cy="108" r="6" />
      <line x1="80" y1="80" x2="40" y2="52" />
      <line x1="80" y1="80" x2="120" y2="52" />
      <line x1="80" y1="80" x2="36" y2="108" />
      <line x1="80" y1="80" x2="124" y2="108" />
      <line x1="46" y1="56" x2="114" y2="56" opacity="0.45" />
    </>
  )
}

function arcs() {
  return (
    <>
      <path d="M24 100 A56 56 0 0 1 136 100" />
      <path d="M34 100 A46 46 0 0 1 126 100" opacity="0.7" />
      <path d="M44 100 A36 36 0 0 1 116 100" opacity="0.45" />
      <line x1="80" y1="44" x2="80" y2="100" opacity="0.5" />
    </>
  )
}

function triCircle() {
  return (
    <>
      <circle cx="62" cy="72" r="28" />
      <circle cx="98" cy="72" r="28" />
      <circle cx="80" cy="104" r="28" />
    </>
  )
}

function grid() {
  const step = 20
  const lines = []
  for (let i = 32; i <= 128; i += step) {
    lines.push(
      <line key={`v${i}`} x1={i} y1="32" x2={i} y2="128" opacity={i === 80 ? 1 : 0.4} />,
      <line key={`h${i}`} x1="32" y1={i} x2="128" y2={i} opacity={i === 80 ? 1 : 0.4} />,
    )
  }
  return <>{lines}</>
}

function venn() {
  return (
    <>
      <circle cx="68" cy="78" r="32" />
      <circle cx="92" cy="78" r="32" />
      <circle cx="80" cy="58" r="32" opacity="0.85" />
    </>
  )
}

function gauge() {
  return (
    <>
      <path d="M32 96 A48 48 0 0 1 128 96" />
      <path d="M44 96 A36 36 0 0 1 116 96" opacity="0.5" />
      <line x1="80" y1="96" x2="104" y2="62" />
      <circle cx="80" cy="96" r="5" fill="var(--geo-bg, transparent)" stroke="currentColor" />
    </>
  )
}

function steps() {
  return (
    <>
      <path d="M28 112 H52 V88 H76 V64 H100 V40 H132" />
      <line x1="28" y1="120" x2="132" y2="120" opacity="0.35" />
    </>
  )
}

function shield() {
  return (
    <>
      <path d="M80 28 L116 44 V76 C116 98 80 120 80 120 C80 120 44 98 44 76 V44 Z" />
      <path d="M62 78 L74 90 L98 64" opacity="0.85" />
    </>
  )
}

function waves() {
  return (
    <>
      <path d="M24 72 C40 56 56 88 80 72 C104 56 120 88 136 72" />
      <path d="M24 92 C40 76 56 108 80 92 C104 76 120 108 136 92" opacity="0.6" />
      <path d="M24 52 C40 36 56 68 80 52 C104 36 120 68 136 52" opacity="0.35" />
    </>
  )
}

function diamond() {
  return (
    <>
      <path d="M80 32 L120 80 L80 128 L40 80 Z" />
      <path d="M80 32 L80 128" opacity="0.45" />
      <path d="M40 80 L120 80" opacity="0.45" />
    </>
  )
}

function dataStack() {
  return (
    <>
      <ellipse cx="80" cy="52" rx="40" ry="14" />
      <path d="M40 52 V88 C40 96 58 102 80 102 C102 102 120 96 120 88 V52" />
      <ellipse cx="80" cy="88" rx="40" ry="14" opacity="0.55" />
      <path d="M52 68 H108" opacity="0.4" />
      <path d="M52 80 H108" opacity="0.4" />
    </>
  )
}

function compass() {
  return (
    <>
      <circle cx="80" cy="80" r="48" />
      <polygon
        points="80,36 88,80 80,124 72,80"
        fill="var(--geo-bg, transparent)"
        stroke="currentColor"
      />
      <line x1="80" y1="32" x2="80" y2="40" />
      <line x1="80" y1="120" x2="80" y2="128" />
      <line x1="32" y1="80" x2="40" y2="80" />
      <line x1="120" y1="80" x2="128" y2="80" />
    </>
  )
}

function lens() {
  return (
    <>
      <circle cx="72" cy="72" r="36" />
      <line x1="98" y1="98" x2="124" y2="124" />
      <circle cx="72" cy="72" r="18" opacity="0.45" />
    </>
  )
}

const ICONS = {
  hexNest,
  orbit,
  layers,
  cube,
  radar,
  network,
  arcs,
  triCircle,
  grid,
  venn,
  gauge,
  steps,
  shield,
  waves,
  diamond,
  dataStack,
  compass,
  lens,
}

/** @typedef {keyof typeof ICONS} GeoIconName */

/**
 * @param {{
 *   name: GeoIconName
 *   stroke?: number
 *   size?: number
 *   className?: string
 *   style?: import('react').CSSProperties
 *   spectrum?: boolean
 * }} props
 */
export function GeoIcon({
  name,
  stroke = 1,
  size = 160,
  className,
  style,
  spectrum = false,
}) {
  const Draw = ICONS[name]
  const gradId = useId().replace(/:/g, '')
  const accent = spectrum ? `url(#${gradId})` : 'currentColor'
  if (!Draw) return null
  return (
    <SvgRoot
      stroke={stroke}
      strokePaint={accent}
      size={size}
      className={className}
      style={style}
    >
      {spectrum ? (
        <defs>
          <CatalogIconSpectrum id={gradId} span={VB} />
        </defs>
      ) : null}
      <Draw stroke={stroke} accent={accent} />
    </SvgRoot>
  )
}

export const GEO_ICON_NAMES = Object.keys(ICONS)