import { useEffect, useMemo, useRef } from 'react'
import { ALL_PIECES, logoPointToXY, type PieceId } from '../../prototype/zGeometry'
import { cutLogoT, scrollState } from './scrollState'

const PIECE_ORDER: PieceId[] = [
  'RED_MAIN',
  'RED_BLADE',
  'BLUE_MAIN',
  'BLUE_SHARD',
]

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function pathForPiece(points: readonly (readonly [number, number])[]): string {
  return points
    .map(([lx, ly], i) => {
      const v = logoPointToXY(lx, ly)
      return `${i === 0 ? 'M' : 'L'}${v.x.toFixed(3)} ${v.y.toFixed(3)}`
    })
    .join(' ')
    .concat(' Z')
}

export function FallbackZCut() {
  const rootRef = useRef<HTMLDivElement>(null)

  const pieces = useMemo(
    () => PIECE_ORDER.map((id) => ALL_PIECES.find((p) => p.id === id)!).filter(Boolean),
    [],
  )

  useEffect(() => {
    let raf = 0
    const tick = () => {
      const logoCut = cutLogoT(scrollState.cut)
      const root = rootRef.current
      if (!root) {
        raf = requestAnimationFrame(tick)
        return
      }
      const visible = scrollState.cut > 0.002 && logoCut < 0.995
      root.style.opacity = visible ? '1' : '0'
      root.style.visibility = visible ? 'visible' : 'hidden'

      const chalk = root.querySelector<SVGLineElement>('[data-cut-chalk]')
      if (chalk) {
        const chalkReveal = smoothstep(0.02, 0.22, logoCut)
        const chalkHold = 1 - smoothstep(0.78, 0.98, logoCut)
        chalk.style.opacity = String(0.85 * chalkReveal * chalkHold)
        chalk.setAttribute('stroke-dashoffset', String((1 - chalkReveal) * 24))
      }

      pieces.forEach((piece) => {
        const g = root.querySelector<SVGGElement>(`[data-cut-piece="${piece.id}"]`)
        if (!g) return
        const isRed = piece.id === 'RED_MAIN' || piece.id === 'RED_BLADE'
        const sign = isRed ? -1 : 1
        const sepSplit = smoothstep(0.18, 0.48, logoCut)
        const sepExit = smoothstep(0.52, 0.96, logoCut)
        const splitAmt = sepSplit * 5
        const exitAmt = sepExit * 14
        const tx = sign * splitAmt * 0.6 - (isRed ? 1 : -1) * exitAmt * 0.45
        const ty = sign * splitAmt * 0.55 + (isRed ? 1 : -1) * exitAmt * 0.38
        const rot = sign * (sepSplit * 6 + sepExit * 10)
        const fillFade = 1 - smoothstep(0.42, 0.72, logoCut)
        const outlineIn = smoothstep(0.38, 0.55, logoCut)
        const outlineOut = 1 - smoothstep(0.7, 0.92, logoCut)
        const outlineOp = outlineIn * outlineOut * (1 - fillFade * 0.5)

        const fill = g.querySelector<SVGPathElement>('[data-cut-fill]')
        const outline = g.querySelector<SVGPathElement>('[data-cut-outline]')
        if (fill) fill.style.opacity = String(0.92 * fillFade)
        if (outline) outline.style.opacity = String(0.55 * outlineOp)

        g.setAttribute(
          'transform',
          `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) rotate(${rot.toFixed(2)})`,
        )
      })

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [pieces])

  const chalk = useMemo(() => {
    const tr = logoPointToXY(98.3, 8.1)
    const bl = logoPointToXY(40.3, 54.7)
    return { x1: tr.x, y1: tr.y, x2: bl.x, y2: bl.y }
  }, [])

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0"
      style={{ opacity: 0, visibility: 'hidden' }}
      aria-hidden
    >
      <svg
        viewBox="-6 -3 12 6"
        className="absolute left-[8%] top-1/2 h-[min(42vw,320px)] w-[min(42vw,320px)] -translate-y-1/2 md:left-[12%]"
        overflow="visible"
      >
        <line
          data-cut-chalk
          x1={chalk.x1}
          y1={chalk.y1}
          x2={chalk.x2}
          y2={chalk.y2}
          stroke="#454850"
          strokeWidth={0.045}
          strokeLinecap="round"
          strokeDasharray={24}
          strokeDashoffset={24}
          opacity={0}
        />
        {pieces.map((piece) => {
          const d = pathForPiece(piece.points)
          const isRed = piece.id === 'RED_MAIN' || piece.id === 'RED_BLADE'
          const fill = isRed ? '#B51224' : '#123D80'
          return (
            <g key={piece.id} data-cut-piece={piece.id}>
              <path
                data-cut-outline
                d={d}
                fill="none"
                stroke="#202329"
                strokeWidth={0.04}
                opacity={0}
              />
              <path data-cut-fill d={d} fill={fill} opacity={0.92} />
            </g>
          )
        })}
      </svg>
    </div>
  )
}