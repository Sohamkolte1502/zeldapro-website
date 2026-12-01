import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { Beat1AnswersSwatch } from './Beat1AnswersSwatch'
import { scrollState } from './scrollState'

gsap.registerPlugin(ScrollTrigger)

/** Story-progress sub-range for Beat 1 (Answers swatch); retime here. */
export const BEAT1: readonly [number, number] = [0, 0.34]

const RED = '#B51224'
const BLUE = '#123D80'
const GRAPHITE = '#202329'
const GREY = '#8a8d94'
const OUT: readonly [number, number][] = [
  [60, 70],
  [150, 40],
  [240, 60],
  [330, 45],
  [350, 150],
  [310, 240],
  [180, 260],
  [70, 220],
]

const TPL: readonly [number, number][] = [
  [50, 50],
  [200, 50],
  [350, 50],
  [350, 150],
  [350, 250],
  [200, 250],
  [50, 250],
  [50, 150],
]

const BEAT3_CARDS = [
  'AI and software are all we do.',
  'The people who plan it also build it.',
  'Start small: one focused project, not a programme.',
  'AI that stays inside your approved data and rules.',
  'Built to last, and supported as a partnership.',
  'Carevie: a healthcare product we built ourselves.',
] as const

const PILL =
  'relative z-10 rounded-full border border-dashed text-[14px] text-[#202329] whitespace-nowrap'
const pillBg = {
  backgroundColor: '#FBFAF6',
  padding: '6px 12px',
  fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
}
const HEADLINE =
  'text-[clamp(1.9rem,3vw,3rem)] font-semibold leading-[1.15] text-[#202329]'
const BODY = 'text-[18px] leading-[1.55] text-[#4a4d54]'

function seg(a: number, b: number, s: number): number {
  return Math.max(0, Math.min(1, (s - a) / (b - a)))
}

function ease(t: number): number {
  return t * t * (3 - 2 * t)
}

function ptsStr(pts: readonly [number, number][]): string {
  return pts.map(([x, y]) => `${x},${y}`).join(' ')
}

function morphPts(t: number): string {
  return TPL.map(([tx, ty], i) => {
    const [ox, oy] = OUT[i]
    const x = tx + (ox - tx) * t
    const y = ty + (oy - ty) * t
    return `${x},${y}`
  }).join(' ')
}

function centroid(pts: readonly [number, number][]): [number, number] {
  const n = pts.length
  let sx = 0
  let sy = 0
  for (const [x, y] of pts) {
    sx += x
    sy += y
  }
  return [sx / n, sy / n]
}

const [CX, CY] = centroid(OUT)

function scalePts(pts: readonly [number, number][], scale: number): string {
  return pts
    .map(([x, y]) => {
      const nx = CX + (x - CX) * scale
      const ny = CY + (y - CY) * scale
      return `${nx},${ny}`
    })
    .join(' ')
}

type Variant = 'live' | 'fallback'

function skipTourToPieces() {
  const el = document.getElementById('what-we-do')
  if (!el) return
  const trigger = ScrollTrigger.getAll().find((t) => t.trigger === el)
  if (!trigger) return
  const target = trigger.start + (trigger.end - trigger.start) * 0.7
  const startY = window.scrollY
  const proxy = { y: startY }
  gsap.to(proxy, {
    y: target,
    duration: 0.85,
    ease: 'power2.inOut',
    onUpdate: () => {
      window.scrollTo(0, proxy.y)
      ScrollTrigger.update()
    },
  })
}

function JourneySkipLink() {
  const linkRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let raf = 0
    const tick = () => {
      const j = scrollState.journey
      const el = linkRef.current
      if (el) {
        const show = j >= 0.18 && j < 0.7
        el.style.visibility = show ? 'visible' : 'hidden'
        el.style.pointerEvents = show ? 'auto' : 'none'
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <button
      ref={linkRef}
      type="button"
      className="pointer-events-none fixed bottom-6 left-6 z-40 text-[13px] text-[#4a4d54] underline-offset-2 hover:underline"
      style={{
        visibility: 'hidden',
        fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
      }}
      onClick={() => skipTourToPieces()}
    >
      Skip the tour
    </button>
  )
}

export function StoryLayer({ variant }: { variant: Variant }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const beat1SwatchWrapRef = useRef<HTMLDivElement>(null)
  const beat23ArtWrapRef = useRef<HTMLDivElement>(null)
  const beat2ArtRef = useRef<SVGGElement>(null)
  const beat3ArtRef = useRef<SVGGElement>(null)

  const b1HeadRef = useRef<HTMLHeadingElement>(null)
  const b1BodyRef = useRef<HTMLParagraphElement>(null)
  const b2HeadRef = useRef<HTMLParagraphElement>(null)
  const b3HeadRef = useRef<HTMLParagraphElement>(null)

  const tplGroupRef = useRef<SVGGElement>(null)
  const mismatchRefs = useRef<(SVGGElement | null)[]>([])
  const morphPolyRef = useRef<SVGPolygonElement>(null)
  const morphFillRef = useRef<SVGPolygonElement>(null)
  const seamRedRef = useRef<SVGPolygonElement>(null)
  const seamBlueRef = useRef<SVGPolygonElement>(null)
  const outLineRef = useRef<SVGPolygonElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (variant !== 'live') return
    let raf = 0
    const tick = () => {
      const s = scrollState.story
      const j = scrollState.journey
      const root = rootRef.current
      const visible = s > 0 && j >= 0.18 && j <= 0.7
      if (root) root.style.visibility = visible ? 'visible' : 'hidden'

      const b1In = seg(0, 0.05, s)
      const b1Out = 1 - seg(0.26, 0.3, s)
      const b1Op = b1In * b1Out
      const b1BodyIn = seg(0.04, 0.09, s)

      if (b1HeadRef.current) b1HeadRef.current.style.opacity = String(b1Op)
      if (b1BodyRef.current) b1BodyRef.current.style.opacity = String(b1Op * b1BodyIn)
      if (beat1SwatchWrapRef.current) beat1SwatchWrapRef.current.style.opacity = String(b1Op)

      const b2In = seg(0.3, 0.34, s)
      const b2Out = 1 - seg(0.55, 0.58, s)
      const b2Op = b2In * b2Out
      const mismatchOut = 1 - seg(0.62, 0.68, s)
      if (b2HeadRef.current) b2HeadRef.current.style.opacity = String(b2Op)
      const beat2ArtOp = s < 0.58 ? b2Op : 1
      if (beat2ArtRef.current) beat2ArtRef.current.style.opacity = String(beat2ArtOp)
      if (beat23ArtWrapRef.current) {
        beat23ArtWrapRef.current.style.opacity = String(s >= 0.3 ? 1 : 0)
        beat23ArtWrapRef.current.style.visibility = s >= 0.3 ? 'visible' : 'hidden'
      }

      if (outLineRef.current) {
        const d = seg(0.32, 0.4, s)
        outLineRef.current.style.strokeDashoffset = String(1 - d)
        outLineRef.current.style.opacity = String(s < 0.58 ? 1 : 0)
      }

      const tplDrop = seg(0.4, 0.46, s)
      if (tplGroupRef.current) {
        const tplOp = s < 0.58 ? b2Op * tplDrop : 0
        tplGroupRef.current.style.opacity = String(tplOp)
        tplGroupRef.current.style.transform = `translateY(${-40 * (1 - tplDrop)}px)`
      }

      mismatchRefs.current.forEach((g, i) => {
        if (!g) return
        const d = seg(0.46 + i * 0.025, 0.54 + i * 0.025, s)
        const inB2 = b2Op * d
        const inB3Out = s >= 0.58 ? mismatchOut : 0
        g.style.opacity = String(s < 0.58 ? inB2 : inB3Out)
      })

      const b3In = seg(0.58, 0.62, s)
      if (b3HeadRef.current) b3HeadRef.current.style.opacity = String(b3In)

      const art3In = seg(0.56, 0.6, s)
      if (beat3ArtRef.current) beat3ArtRef.current.style.opacity = String(art3In)

      const morphT = ease(seg(0.62, 0.74, s))
      if (morphPolyRef.current) {
        morphPolyRef.current.setAttribute('points', morphPts(morphT))
        const solid = morphT > 0.98 ? 1 : morphT
        morphPolyRef.current.setAttribute('stroke', solid > 0.5 ? GRAPHITE : GREY)
        morphPolyRef.current.setAttribute('stroke-dasharray', solid > 0.98 ? 'none' : '6 5')
        morphPolyRef.current.setAttribute('stroke-width', solid > 0.98 ? '1.6' : '1.4')
      }

      const seamRedD = seg(0.74, 0.82, s)
      if (seamRedRef.current) seamRedRef.current.style.strokeDashoffset = String(1 - seamRedD)
      const seamBlueD = seg(0.8, 0.88, s)
      if (seamBlueRef.current) seamBlueRef.current.style.strokeDashoffset = String(1 - seamBlueD)

      if (morphFillRef.current) {
        morphFillRef.current.style.opacity = String(seg(0.84, 0.9, s))
        morphFillRef.current.setAttribute('points', morphPts(morphT))
      }
      if (seamRedRef.current) seamRedRef.current.setAttribute('points', scalePts(OUT, 0.94))
      if (seamBlueRef.current) seamBlueRef.current.setAttribute('points', scalePts(OUT, 0.88))

      cardRefs.current.forEach((el, i) => {
        if (!el) return
        const c = seg(0.74 + i * 0.03, 0.74 + i * 0.03 + 0.05, s)
        el.style.opacity = String(c)
      })

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [variant])

  if (variant === 'fallback') {
    return (
      <div className="relative z-10 px-6 py-12 text-left">
        <div className="mb-16 max-w-xl">
          <h2
            className={`mb-4 ${HEADLINE}`}
            style={{ fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)" }}
          >
            We build AI and software around how your business actually works.
          </h2>
          <p
            className={`mb-6 ${BODY}`}
            style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
          >
            AI that answers from your own data, runs routine tasks, and spots problems early. Planned,
            built, secured and supported by one team.
          </p>
          <Beat1AnswersSwatch variant="fallback" beat1Range={BEAT1} />
        </div>
        <div className="mb-16 max-w-xl">
          <p
            className="mb-4 text-[clamp(1.6rem,2.6vw,2.6rem)] font-semibold leading-tight text-[#202329]"
            style={{ fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)" }}
          >
            Standard AI is cut for an average company. Yours isn&apos;t.
          </p>
          <p
            className="text-[17px] leading-relaxed text-[#4a4d54]"
            style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
          >
            Gaps appear where a standard template meets your rules, old systems and manual steps.
          </p>
        </div>
        <div className="max-w-xl">
          <p
            className="mb-6 text-[clamp(1.6rem,2.6vw,2.6rem)] font-semibold leading-tight text-[#202329]"
            style={{ fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)" }}
          >
            Cut to fit, by the people who build it.
          </p>
          <ul
            className="space-y-3 text-[14px] text-[#202329]"
            style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
          >
            {BEAT3_CARDS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  const gridShellStyle = {
    visibility: 'hidden' as const,
    top: 'var(--nav-h, 64px)',
    height: 'calc(100svh - var(--nav-h, 64px))',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(340px, 1.12fr)',
    columnGap: '4vw',
    alignItems: 'center',
    maxWidth: 1240,
    margin: '0 auto',
    padding: '0 5vw',
    width: '100%',
    boxSizing: 'border-box' as const,
  }

  return (
    <>
      <div
        ref={rootRef}
        className="pointer-events-none fixed left-0 right-0 z-30"
        style={{ ...gridShellStyle, background: 'transparent' }}
        aria-hidden={false}
      >
        <div className="relative min-h-[min(70svh,640px)] w-full min-w-0">
          <div className="absolute inset-0 flex flex-col justify-center pr-[clamp(0px,2vw,24px)]">
            <h2
              ref={b1HeadRef}
              className={`max-w-[520px] ${HEADLINE}`}
              style={{
                fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)",
                opacity: 0,
              }}
            >
              We build AI and software around how your business actually works.
            </h2>
            <p
              ref={b1BodyRef}
              className={`mt-5 max-w-[520px] ${BODY}`}
              style={{
                fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
                opacity: 0,
              }}
            >
              AI that answers from your own data, runs routine tasks, and spots problems early. Planned,
              built, secured and supported by one team.
            </p>
          </div>

          <p
            ref={b2HeadRef}
            className={`absolute inset-x-0 top-1/2 max-w-[520px] -translate-y-1/2 pr-[clamp(0px,2vw,24px)] ${HEADLINE}`}
            style={{
              fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)",
              opacity: 0,
            }}
          >
            Standard AI is cut for an average company. Yours isn&apos;t.
          </p>

          <div className="absolute inset-0 flex min-w-0 flex-col justify-center pr-[clamp(0px,2vw,24px)]">
            <p
              ref={b3HeadRef}
              className={`max-w-[520px] shrink-0 ${HEADLINE}`}
              style={{
                fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)",
                opacity: 0,
              }}
            >
              Cut to fit, by the people who build it.
            </p>
            <div className="mt-4 grid max-w-[520px] grid-cols-2 gap-3">
              {BEAT3_CARDS.map((text, i) => (
                <div
                  key={text}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  className="rounded-md border border-dashed text-[15px] text-[#202329]"
                  style={{
                    opacity: 0,
                    backgroundColor: '#FBFAF6',
                    padding: '12px 14px',
                    borderColor: i < 3 ? RED : BLUE,
                    fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)",
                  }}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative min-h-[min(70svh,640px)] w-full min-w-0">
          <div
            ref={beat1SwatchWrapRef}
            className="relative z-10 flex h-full w-full max-w-[560px] flex-col justify-center lg:ml-auto"
            style={{ opacity: 0 }}
          >
            <Beat1AnswersSwatch variant="live" beat1Range={BEAT1} beat1Opacity={1} />
          </div>

          <div
            ref={beat23ArtWrapRef}
            className="absolute inset-0 flex items-center justify-center"
            style={{ visibility: 'hidden', opacity: 0 }}
          >
            <div className="relative w-full" style={{ aspectRatio: '4 / 3', maxHeight: '64svh' }}>
            <svg viewBox="0 0 400 300" aria-hidden className="block h-full w-full">
            <g ref={beat2ArtRef} style={{ opacity: 0 }}>
              <polygon
                ref={outLineRef}
                points={ptsStr(OUT)}
                fill="none"
                stroke={GRAPHITE}
                strokeWidth={1.6}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1}
              />
              <g ref={tplGroupRef} style={{ opacity: 0 }}>
                <polygon
                  points={ptsStr(TPL)}
                  fill="none"
                  stroke={GREY}
                  strokeWidth={1.4}
                  strokeDasharray="6 5"
                />
              </g>
              {(
                [
                  [55, 60, 'your rules', 8, -28],
                  [350, 100, 'old systems', -72, -8],
                  [120, 245, 'manual steps', 10, 16],
                ] as const
              ).map(([cx, cy, label, ox, oy], i) => (
                <g
                  key={label}
                  ref={(el) => {
                    mismatchRefs.current[i] = el
                  }}
                  style={{ opacity: 0 }}
                >
                  <circle cx={cx} cy={cy} r={4} fill={RED} />
                  <foreignObject x={cx + ox} y={cy + oy} width={140} height={40}>
                    <span className={PILL} style={{ ...pillBg, borderColor: RED }}>
                      {label}
                    </span>
                  </foreignObject>
                </g>
              ))}
            </g>

            <g ref={beat3ArtRef} style={{ opacity: 0 }}>
              <polygon
                ref={morphFillRef}
                points={ptsStr(TPL)}
                fill="rgba(18,61,128,0.06)"
                stroke="none"
                style={{ opacity: 0 }}
              />
              <polygon
                ref={morphPolyRef}
                points={ptsStr(TPL)}
                fill="none"
                stroke={GREY}
                strokeWidth={1.4}
                strokeDasharray="6 5"
              />
              <polygon
                ref={seamRedRef}
                points={scalePts(OUT, 0.94)}
                fill="none"
                stroke={RED}
                strokeWidth={2.2}
                strokeDasharray="8 5"
                pathLength={1}
                strokeDashoffset={1}
              />
              <polygon
                ref={seamBlueRef}
                points={scalePts(OUT, 0.88)}
                fill="none"
                stroke={BLUE}
                strokeWidth={2.2}
                strokeDasharray="8 5"
                pathLength={1}
                strokeDashoffset={1}
              />
            </g>
            </svg>
            </div>
          </div>
        </div>
      </div>
      {variant === 'live' ? <JourneySkipLink /> : null}
    </>
  )
}