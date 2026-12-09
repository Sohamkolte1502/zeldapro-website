import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { AI_SOLUTIONS, GROUP_LABEL, SERVICES } from '../../data/pieces'
import { scrollState } from './scrollState'

const TEMPLATES = [
  '4,6 70,2 96,22 92,60 14,62 2,34',
  '8,4 88,8 98,40 80,62 6,58 2,28',
  '2,12 52,2 96,10 90,56 40,62 6,50',
  '10,2 94,14 98,52 56,62 4,56 6,24',
  '2,6 80,4 98,30 84,62 22,60 4,40',
  '6,10 46,2 92,6 96,48 62,62 8,58',
] as const

const RED = '#B51224'
const BLUE = '#123D80'

function seg(a: number, b: number, cut: number): number {
  return Math.max(0, Math.min(1, (cut - a) / (b - a)))
}

type Variant = 'live' | 'fallback'

type PieceTone = 'red' | 'blue'

type PieceRecord = (typeof AI_SOLUTIONS)[number]

function groupLabel(tone: PieceTone): string {
  const g = GROUP_LABEL as Record<string, string>
  if (tone === 'red') return g.solutions ?? g.make ?? g.red ?? 'What we make'
  return g.services ?? g.build ?? g.blue ?? 'How we build it'
}

function rgba(hex: string, a: number): string {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${a})`
}

function PieceDetail({ piece }: { piece: PieceRecord }) {
  const tone: PieceTone = AI_SOLUTIONS.some((p) => p.id === piece.id) ? 'red' : 'blue'
  const color = tone === 'red' ? RED : BLUE
  return (
    <>
      <p
        className="text-xs font-medium tracking-wide"
        style={{
          color,
          fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
        }}
      >
        {groupLabel(tone)}
      </p>
      <p
        className="mt-1 text-[20px] font-semibold text-[#202329]"
        style={{ fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)" }}
      >
        {piece.name}
      </p>
      <p
        className="mt-2 text-[16px] leading-relaxed text-[#4a4d54]"
        style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
      >
        {piece.description}
      </p>
    </>
  )
}

type LivePieceProps = {
  piece: PieceRecord
  tone: PieceTone
  index: number
  code: string
  btnRef: (el: HTMLButtonElement | null) => void
  isActive: boolean
  onEnter: () => void
  onLeave: () => void
  onFocus: () => void
  onBlur: () => void
}

function LivePiece({
  piece,
  tone,
  index,
  code,
  btnRef,
  isActive,
  onEnter,
  onLeave,
  onFocus,
  onBlur,
}: LivePieceProps) {
  const color = tone === 'red' ? RED : BLUE
  const points = TEMPLATES[index % TEMPLATES.length]
  const flip = index % 2 === 1

  return (
    <button
      ref={btnRef}
      type="button"
      aria-label={`${piece.name}. ${piece.description}`}
      tabIndex={-1}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      className={clsx(
        'relative overflow-hidden rounded-sm border-0 bg-transparent p-0 text-left',
        'h-[clamp(88px,11vh,124px)] w-[clamp(190px,13.5vw,260px)]',
        'pointer-events-none transition-[transform] duration-[180ms] ease-out',
        isActive && 'pointer-events-auto -translate-y-1.5',
      )}
    >
      <svg
        viewBox="0 0 100 64"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
        aria-hidden
      >
        <polygon
          data-outline=""
          points={points}
          fill={rgba(color, 0)}
          stroke={color}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1}
        />
        <polygon
          data-stitch=""
          points={points}
          fill="none"
          stroke={color}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
          strokeDasharray="3 2.2"
          opacity={0}
          transform="translate(50 32) scale(0.92) translate(-50 -32)"
        />
        <line
          x1={88}
          y1={19.2}
          x2={88}
          y2={44.8}
          stroke="#202329"
          strokeOpacity={0.3}
          strokeWidth={0.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div
        data-piece-text=""
        className={clsx(
          'relative z-10 flex h-full min-w-0 flex-col overflow-hidden transition-colors duration-[180ms] ease-out',
          isActive && 'text-white',
        )}
        style={{
          fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
          padding: '14px 16px',
          opacity: 0,
        }}
      >
        <span className="shrink-0 text-[11px] font-medium leading-none" style={{ color: isActive ? '#fff' : color }}>
          {code}
        </span>
        <span
          className={clsx(
            'mt-1.5 line-clamp-3 break-words text-[13.5px] font-medium leading-[1.22]',
            isActive ? 'text-white' : 'text-[#202329]',
          )}
        >
          {piece.name}
        </span>
      </div>
    </button>
  )
}

function FallbackCard({ piece, tone, code }: { piece: PieceRecord; tone: PieceTone; code: string }) {
  const color = tone === 'red' ? RED : BLUE
  return (
    <div
      className="rounded-lg border p-4"
      style={{
        borderColor: color,
        backgroundColor: rgba(color, 0.12),
        fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
      }}
    >
      <p className="text-[11px] font-medium" style={{ color }}>
        {code}
      </p>
      <p className="mt-1 text-[15px] font-medium text-[#202329]">{piece.name}</p>
      <p className="mt-2 text-[14px] leading-relaxed text-[#4a4d54]">{piece.description}</p>
    </div>
  )
}

function updatePieceDom(
  el: HTMLButtonElement,
  color: string,
  draw: number,
  stitch: number,
  hot: boolean,
  interactive: boolean,
) {
  const outline = el.querySelector('[data-outline]') as SVGPolygonElement | null
  const stitchEl = el.querySelector('[data-stitch]') as SVGPolygonElement | null
  const textEl = el.querySelector('[data-piece-text]') as HTMLElement | null
  if (outline) {
    outline.setAttribute('stroke-dashoffset', String(1 - draw))
    outline.setAttribute('fill', rgba(color, hot ? 0.92 : draw * 0.12))
  }
  if (stitchEl) stitchEl.setAttribute('opacity', String(0.7 * stitch))
  if (textEl) textEl.style.opacity = String(draw)
  el.style.pointerEvents = interactive || hot ? 'auto' : 'none'
  el.tabIndex = interactive || hot ? 0 : -1
}

export function PiecesLayer({ variant }: { variant: Variant }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const redLabelRef = useRef<HTMLParagraphElement>(null)
  const blueLabelRef = useRef<HTMLParagraphElement>(null)
  const closingRef = useRef<HTMLParagraphElement>(null)
  const redPieceRefs = useRef<(HTMLButtonElement | null)[]>([])
  const bluePieceRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [activeId, setActiveId] = useState<string | null>(null)
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const focusRef = useRef<string | null>(null)

  useEffect(() => {
    focusRef.current = activeId ?? focusedId
  }, [activeId, focusedId])

  const redPieces = AI_SOLUTIONS ?? []
  const bluePieces = SERVICES ?? []

  const activePiece = [...redPieces, ...bluePieces].find((p) => p.id === (activeId ?? focusedId))

  useEffect(() => {
    if (variant !== 'live') return
    let raf = 0
    const tick = () => {
      const cut = scrollState.cut
      const journey = scrollState.journey
      const headline = headlineRef.current
      const layoutT = seg(0.5, 0.58, cut)

      if (headline) {
        headline.style.opacity = String(seg(0.5, 0.55, cut))
        headline.style.transform = `scale(${1 - 0.3 * layoutT})`
        headline.style.transformOrigin = 'top center'
      }

      const root = rootRef.current
      if (root) {
        const show = journey >= 0.68
        const layerOp = seg(0.68, 0.72, journey)
        root.style.visibility = show ? 'visible' : 'hidden'
        root.style.pointerEvents = show ? 'auto' : 'none'
        root.style.opacity = String(layerOp)
        root.style.justifyContent = layoutT > 0.01 ? 'flex-start' : 'flex-start'
        const vhFit = Math.min(1, window.innerHeight / 820)
        root.style.setProperty('--layer-fit', String(vhFit))
        root.style.fontSize = `${vhFit * 100}%`
      }

      if (redLabelRef.current) redLabelRef.current.style.opacity = String(seg(0.55, 0.58, cut))
      if (blueLabelRef.current) blueLabelRef.current.style.opacity = String(seg(0.68, 0.71, cut))
      if (closingRef.current) closingRef.current.style.opacity = String(seg(0.92, 1, cut))

      const stitchP = seg(0.85, 0.95, cut)
      const interactive = cut >= 0.9
      const hotId = focusRef.current

      redPieces.forEach((piece, i) => {
        const el = redPieceRefs.current[i]
        if (!el) return
        const draw = seg(0.55 + i * 0.025, 0.55 + i * 0.025 + 0.08, cut)
        updatePieceDom(el, RED, draw, stitchP, piece.id === hotId, interactive)
      })
      bluePieces.forEach((piece, i) => {
        const el = bluePieceRefs.current[i]
        if (!el) return
        const draw = seg(0.68 + i * 0.0165, 0.68 + i * 0.0165 + 0.06, cut)
        updatePieceDom(el, BLUE, draw, stitchP, piece.id === hotId, interactive)
      })

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [variant])

  if (variant === 'fallback') {
    return (
      <div className="relative z-10 px-6 py-16">
        <h2
          className="mx-auto mb-10 max-w-3xl text-center text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-tight text-[#202329]"
          style={{ fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)" }}
        >
          Fifteen pieces. We cut the ones you need.
        </h2>
        <div className="mx-auto max-w-lg space-y-4">
          <h3
            className="text-xs tracking-[0.08em] text-[#B51224]"
            style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
          >
            {groupLabel('red')}
          </h3>
          {redPieces.map((piece, i) => (
            <FallbackCard key={piece.id} piece={piece} tone="red" code={`A${i + 1}`} />
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-lg space-y-4">
          <h3
            className="text-xs tracking-[0.08em] text-[#123D80]"
            style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
          >
            {groupLabel('blue')}
          </h3>
          {bluePieces.map((piece, i) => (
            <FallbackCard key={piece.id} piece={piece} tone="blue" code={`S${i + 1}`} />
          ))}
        </div>
        <p
          className="mx-auto mt-12 max-w-xl text-center text-[20px] text-[#202329]"
          style={{ fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)" }}
        >
          No business needs all fifteen. We measure first.
        </p>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className="pointer-events-none flex h-[calc(100svh-var(--nav-h,64px)-32px)] max-h-[calc(100svh-var(--nav-h,64px)-32px)] w-full flex-col items-center px-3 pb-2 pt-0"
      style={{ visibility: 'hidden' }}
    >
      <h2
        ref={headlineRef}
        className="max-w-3xl shrink-0 text-center text-[clamp(1.65rem,min(4vw,3.4vh),3.4rem)] font-semibold leading-tight text-[#202329]"
        style={{
          fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)",
          opacity: 0,
        }}
      >
        Fifteen pieces. We cut the ones you need.
      </h2>

      <div className="mt-1 flex min-h-0 w-full max-w-[min(1100px,96vw)] flex-1 shrink items-start justify-center gap-[72px]">
        <div className="flex flex-col items-center">
          <p
            ref={redLabelRef}
            className="mb-2 text-xs tracking-[0.08em] text-[#B51224]"
            style={{
              fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
              opacity: 0,
            }}
          >
            {groupLabel('red')}
          </p>
          <div className="grid grid-cols-3 gap-[22px]">
            {redPieces.map((piece, i) => (
              <LivePiece
                key={piece.id}
                piece={piece}
                tone="red"
                index={i}
                code={`A${i + 1}`}
                btnRef={(el) => {
                  redPieceRefs.current[i] = el
                }}
                isActive={activeId === piece.id || focusedId === piece.id}
                onEnter={() => setActiveId(piece.id)}
                onLeave={() => setActiveId((id) => (id === piece.id ? null : id))}
                onFocus={() => setFocusedId(piece.id)}
                onBlur={() => setFocusedId((id) => (id === piece.id ? null : id))}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <p
            ref={blueLabelRef}
            className="mb-2 text-xs tracking-[0.08em] text-[#123D80]"
            style={{
              fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
              opacity: 0,
            }}
          >
            {groupLabel('blue')}
          </p>
          <div className="grid grid-cols-3 gap-[22px]">
            {bluePieces.map((piece, i) => (
              <LivePiece
                key={piece.id}
                piece={piece}
                tone="blue"
                index={i}
                code={`S${i + 1}`}
                btnRef={(el) => {
                  bluePieceRefs.current[i] = el
                }}
                isActive={activeId === piece.id || focusedId === piece.id}
                onEnter={() => setActiveId(piece.id)}
                onLeave={() => setActiveId((id) => (id === piece.id ? null : id))}
                onFocus={() => setFocusedId(piece.id)}
                onBlur={() => setFocusedId((id) => (id === piece.id ? null : id))}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 w-full max-w-[640px] shrink-0 px-2 text-center" style={{ height: 110 }}>
        {activePiece ? (
          <PieceDetail piece={activePiece} />
        ) : (
          <p
            className="text-[15px] text-[#4a4d54]"
            style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
          >
            Hover or tap a piece to see what it is.
          </p>
        )}
      </div>

      <p
        ref={closingRef}
        className="mt-auto shrink-0 pt-2 text-center text-[20px] text-[#202329]"
        style={{
          fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)",
          opacity: 0,
        }}
      >
        No business needs all fifteen. We measure first.
      </p>
    </div>
  )
}