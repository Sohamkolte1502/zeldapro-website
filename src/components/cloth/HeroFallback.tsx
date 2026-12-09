import { useEffect, useMemo, useRef } from 'react'
import { ALL_PIECES, type PieceId } from '../../prototype/zGeometry'

type HeroFallbackProps = {
  onComplete: () => void
}

const PIECE_ORDER: PieceId[] = [
  'RED_MAIN',
  'RED_BLADE',
  'BLUE_MAIN',
  'BLUE_SHARD',
]

function pathForPiece(points: readonly (readonly [number, number])[]): string {
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(' ')
    .concat(' Z')
}

export function HeroFallback({ onComplete }: HeroFallbackProps) {
  const done = useRef(false)
  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  const pieces = useMemo(
    () => PIECE_ORDER.map((id) => ALL_PIECES.find((p) => p.id === id)!).filter(Boolean),
    [],
  )

  useEffect(() => {
    if (done.current) return
    if (reduced) {
      done.current = true
      onComplete()
      return
    }
    const t = window.setTimeout(() => {
      if (!done.current) {
        done.current = true
        onComplete()
      }
    }, 5800)
    return () => window.clearTimeout(t)
  }, [onComplete, reduced])

  return (
    <div
      className="absolute inset-0 h-full w-full"
      style={{
        backgroundColor: '#F7F7F4',
        backgroundImage: `
          repeating-linear-gradient(
            90deg,
            rgba(32, 35, 41, 0.03) 0px,
            rgba(32, 35, 41, 0.03) 1px,
            transparent 1px,
            transparent 4px
          ),
          repeating-linear-gradient(
            0deg,
            rgba(32, 35, 41, 0.025) 0px,
            rgba(32, 35, 41, 0.025) 1px,
            transparent 1px,
            transparent 6px
          )
        `,
      }}
      aria-hidden
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute left-[8%] top-1/2 h-[min(42vw,320px)] w-[min(42vw,320px)] -translate-y-1/2 md:left-[12%]"
      >
        {pieces.map((piece, i) => {
          const stroke =
            piece.id === 'RED_MAIN' || piece.id === 'RED_BLADE'
              ? '#B51224'
              : '#123D80'
          const dashKey = piece.id
          return (
            <path
              key={piece.id}
              d={pathForPiece(piece.points)}
              fill="none"
              stroke={stroke}
              strokeWidth={1.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 3"
              className={reduced ? undefined : `hv5-stitch hv5-stitch-${dashKey}`}
              style={
                reduced
                  ? undefined
                  : { animationDelay: `${0.8 + i * 0.35}s` }
              }
            />
          )
        })}
      </svg>
      <style>{`
        @keyframes hv5-stitch-draw {
          from { stroke-dashoffset: 120; }
          to { stroke-dashoffset: 0; }
        }
        .hv5-stitch {
          stroke-dashoffset: 120;
          animation: hv5-stitch-draw 5s linear forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .hv5-stitch { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  )
}