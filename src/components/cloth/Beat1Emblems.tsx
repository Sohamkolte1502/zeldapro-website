import clsx from 'clsx'
import { useEffect, useId, useRef, type RefObject } from 'react'

export const BEAT1_TABS = [
  {
    num: '01',
    title: 'Answers from your data',
    description:
      'A question comes in. The answer is drawn from your documents, with the source shown.',
  },
  {
    num: '02',
    title: 'Tasks that run themselves',
    description:
      "A routine task runs step by step and stops for a person's approval.",
  },
  {
    num: '03',
    title: 'Problems caught early',
    description: 'A signal is watched. When it crosses a limit, someone is alerted early.',
  },
] as const

const RED = '#B51224'
const BLUE = '#123D80'
const STEEL = '#9aa3ae'
const GREY = '#8a8d94'

type ColorKey = 'r' | 'b'

type PartSpec = {
  d: string
  c: ColorKey
  f?: boolean
  t?: readonly [string, number, number]
}

const EMBLEMS: readonly { alt: string; parts: readonly PartSpec[] }[] = [
  {
    alt: 'A speech bubble with three lines of text and a source tag',
    parts: [
      { d: 'M60 50H340L360 70V190L340 210H190L130 262L140 210H60L40 190V70Z', c: 'r', f: true },
      { d: 'M90 100H310', c: 'r' },
      { d: 'M90 135H280', c: 'r' },
      { d: 'M90 170H215', c: 'r' },
      { d: 'M245 160H335V184H245Z', c: 'b', f: true, t: ['SOURCE', 290, 176] },
    ],
  },
  {
    alt: 'Three steps climbing a staircase, the last one an approval gate with a check mark',
    parts: [
      { d: 'M50 200H106V256H50Z', c: 'r', f: true },
      { d: 'M106 228H139V158H172', c: 'r' },
      { d: 'M172 130H228V186H172Z', c: 'r', f: true },
      { d: 'M228 158H261V88H294', c: 'r' },
      { d: 'M294 60H350V116H294Z', c: 'b', f: true, t: ['APPROVE', 322, 132] },
      { d: 'M308 90L319 101L338 76', c: 'b' },
    ],
  },
  {
    alt: 'A rising line crossing a limit, with an alert marker at the top',
    parts: [
      { d: 'M40 262H360', c: 'r' },
      { d: 'M40 120H360', c: 'b' },
      { d: 'M50 235L95 208L135 220L180 176L220 190L262 132L292 152L330 78', c: 'r' },
      { d: 'M330 40L310 76H350Z', c: 'r', f: true, t: ['EARLY', 330, 96] },
    ],
  },
] as const

function colorOf(c: ColorKey): string {
  return c === 'r' ? RED : BLUE
}

export function beat1StoryProgress(story: number, beat1: readonly [number, number]): number {
  return Math.max(0, Math.min(1, (story - beat1[0]) / (beat1[1] - beat1[0])))
}

export type Beat1PartRefs = {
  mask: SVGPathElement
  fill?: SVGPathElement
  label?: SVGTextElement
  length: number
  strokeColor: string
}

export type Beat1EmblemRefs = {
  root: SVGGElement
  parts: Beat1PartRefs[]
  totalLength: number
  needle: SVGGElement
  thread: SVGPathElement
}

export type Beat1ArtRefs = {
  emblems: (Beat1EmblemRefs | null)[]
  lengthsReady: boolean
}

function emblemOpacity(e: number, thirdFloat: number, beat1p: number): number {
  if (beat1p <= 0) return 0
  if (e === 2 && thirdFloat >= 2) return 1
  if (thirdFloat < (e === 0 ? 0 : e - 0.1)) return 0
  if (e < 2 && thirdFloat >= e + 0.9 && thirdFloat < e + 1) {
    return 1 - (thirdFloat - e - 0.9) / 0.1
  }
  if (e > 0 && thirdFloat >= e - 0.1 && thirdFloat < e) {
    return (thirdFloat - (e - 0.1)) / 0.1
  }
  if (thirdFloat >= e && thirdFloat < (e === 2 ? 3 : e + 0.9)) return 1
  return 0
}

function emblemStitch(e: number, thirdFloat: number): number {
  if (thirdFloat <= e - 0.1) return 0
  if (e > 0 && thirdFloat < e) {
    const t = (thirdFloat - (e - 0.1)) / 0.1
    return Math.min(1, t * (0.1 / 0.6))
  }
  const local = thirdFloat - e
  if (local < 0) return 0
  if (local < 0.6) return local / 0.6
  return 1
}

function findPointOnEmblem(emblem: Beat1EmblemRefs, distance: number): { x: number; y: number; angle: number; color: string } {
  let acc = 0
  for (const part of emblem.parts) {
    const end = acc + part.length
    if (distance <= end + 1e-6) {
      const t = Math.max(0, Math.min(1, (distance - acc) / part.length))
      const len = part.length * t
      const pt = part.mask.getPointAtLength(len)
      const pt2 = part.mask.getPointAtLength(Math.min(len + 2, part.length))
      const angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x)
      return { x: pt.x, y: pt.y, angle, color: part.strokeColor }
    }
    acc = end
  }
  const last = emblem.parts[emblem.parts.length - 1]!
  const pt = last.mask.getPointAtLength(last.length)
  return { x: pt.x, y: pt.y, angle: 0, color: last.strokeColor }
}

export function updateBeat1ArtFixed(art: Beat1ArtRefs, beat1p: number): { activeTab: number } {
  const thirdFloat = beat1p * 3
  const activeTab = Math.min(2, Math.max(0, beat1p >= 1 ? 2 : Math.floor(thirdFloat + 1e-8)))

  art.emblems.forEach((emblem, e) => {
    if (!emblem) return
    const op = emblemOpacity(e, thirdFloat, beat1p)
    emblem.root.style.opacity = String(op)
    const stitch = emblemStitch(e, thirdFloat)
    const drawLen = stitch * emblem.totalLength
    let acc = 0
    let needleAt = -1

    emblem.parts.forEach((part) => {
      const partEnd = acc + part.length
      let partProg = 0
      if (drawLen >= partEnd) partProg = 1
      else if (drawLen > acc) partProg = (drawLen - acc) / part.length

      part.mask.style.strokeDashoffset = String(1 - partProg)
      if (part.fill) part.fill.style.opacity = String(partProg >= 1 ? 1 : 0)
      if (part.label) part.label.style.opacity = String(partProg >= 1 ? 1 : 0)

      if (partProg > 0 && partProg < 1 && op > 0.02) needleAt = acc + part.length * partProg
      acc = partEnd
    })

    const showNeedle = needleAt >= 0 && stitch < 1 && op > 0.05
    emblem.needle.style.opacity = showNeedle ? '1' : '0'
    if (showNeedle) {
      const { x, y, angle, color } = findPointOnEmblem(emblem, needleAt)
      emblem.needle.setAttribute('transform', `translate(${x},${y}) rotate(${(angle * 180) / Math.PI})`)
      emblem.thread.setAttribute('stroke', color)
      emblem.thread.setAttribute('d', `M-5,3 Q-12,8 -16,16`)
    }
  })

  return { activeTab }
}

function EmblemParts({
  spec,
  emblemIndex,
  maskPrefix,
  register,
  staticStitched,
}: {
  spec: (typeof EMBLEMS)[number]
  emblemIndex: number
  maskPrefix: string
  register: (idx: number, el: Beat1EmblemRefs | null) => void
  staticStitched?: boolean
}) {
  const groupRef = useRef<SVGGElement>(null)
  const needleRef = useRef<SVGGElement>(null)
  const threadRef = useRef<SVGPathElement>(null)
  const partMaskRefs = useRef<(SVGPathElement | null)[]>([])
  const partFillRefs = useRef<(SVGPathElement | null)[]>([])
  const partLabelRefs = useRef<(SVGTextElement | null)[]>([])

  useEffect(() => {
    const root = groupRef.current
    const needle = needleRef.current
    const thread = threadRef.current
    if (!root || !needle || !thread) return

    const parts: Beat1PartRefs[] = spec.parts.map((p, i) => {
      const mask = partMaskRefs.current[i]!
      const strokeColor = colorOf(p.c)
      const length = mask.getTotalLength()
      return {
        mask,
        fill: partFillRefs.current[i] ?? undefined,
        label: partLabelRefs.current[i] ?? undefined,
        length,
        strokeColor,
      }
    })

    if (staticStitched) {
      parts.forEach((part) => {
        part.mask.style.strokeDashoffset = '0'
        if (part.fill) part.fill.style.opacity = '1'
        if (part.label) part.label.style.opacity = '1'
      })
      needle.style.opacity = '0'
      return
    }

    const totalLength = parts.reduce((s, p) => s + p.length, 0)
    register(emblemIndex, { root, parts, totalLength, needle, thread })
    return () => register(emblemIndex, null)
  }, [emblemIndex, register, spec.parts, staticStitched])

  return (
    <g
      ref={groupRef}
      role="img"
      aria-label={spec.alt}
      style={{ opacity: staticStitched ? 1 : 0 }}
    >
      {spec.parts.map((p, i) => {
        const stroke = colorOf(p.c)
        const maskId = `${maskPrefix}-e${emblemIndex}-p${i}`
        const fillOpacity = p.c === 'r' ? 'rgba(181,18,36,0.1)' : 'rgba(18,61,128,0.1)'
        return (
          <g key={maskId}>
            <defs>
              <mask id={maskId}>
                <path
                  ref={(el) => {
                    partMaskRefs.current[i] = el
                  }}
                  d={p.d}
                  fill="none"
                  stroke="white"
                  strokeWidth={9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={staticStitched ? 0 : 1}
                />
              </mask>
            </defs>
            <path
              d={p.d}
              fill="none"
              stroke={stroke}
              strokeWidth={2.6}
              strokeDasharray="7 5"
              strokeLinecap="round"
              strokeLinejoin="round"
              mask={`url(#${maskId})`}
            />
            {p.f ? (
              <path
                ref={(el) => {
                  partFillRefs.current[i] = el
                }}
                d={p.d}
                fill={fillOpacity}
                stroke="none"
                style={{ opacity: staticStitched ? 1 : 0 }}
              />
            ) : null}
            {p.t ? (
              <text
                ref={(el) => {
                  partLabelRefs.current[i] = el
                }}
                x={p.t[1]}
                y={p.t[2]}
                fill={stroke}
                fontSize={9}
                fontFamily="ui-monospace, 'SF Mono', Menlo, monospace"
                style={{ opacity: staticStitched ? 1 : 0 }}
              >
                {p.t[0]}
              </text>
            ) : null}
          </g>
        )
      })}
      <g ref={needleRef} style={{ opacity: 0 }} aria-hidden>
        <polygon points="0,-14 6,10 -6,10" fill={STEEL} />
        <path
          ref={threadRef}
          d="M-5,3 Q-12,8 -16,16"
          fill="none"
          stroke={RED}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      </g>
    </g>
  )
}

export function Beat1EmblemSvg({
  artRefs,
}: {
  artRefs: RefObject<Beat1ArtRefs>
}) {
  const baseId = useId().replace(/:/g, '')

  const register = (idx: number, el: Beat1EmblemRefs | null) => {
    if (!artRefs.current) {
      artRefs.current = { emblems: [null, null, null], lengthsReady: false }
    }
    artRefs.current.emblems[idx] = el
    artRefs.current.lengthsReady = artRefs.current.emblems.every(Boolean)
  }

  return (
    <figure className="mx-auto w-full" style={{ width: 'min(46vw, 640px)' }}>
      <svg viewBox="0 0 400 300" className="block w-full">
        {EMBLEMS.map((em, i) => (
          <EmblemParts key={em.alt} spec={em} emblemIndex={i} maskPrefix={baseId} register={register} />
        ))}
      </svg>
      <figcaption
        className="mt-2 text-center text-[10px] uppercase tracking-[0.12em]"
        style={{ color: GREY, fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace" }}
      >
        SAMPLE · ILLUSTRATIVE · 1 OF 6 AI SOLUTIONS
      </figcaption>
    </figure>
  )
}

export function Beat1EmblemFallbackStack() {
  const baseId = useId().replace(/:/g, '')

  return (
    <div className="mt-8 space-y-10">
      {EMBLEMS.map((em, i) => {
        const tab = BEAT1_TABS[i]!
        return (
          <article
            key={em.alt}
            className="rounded-sm border border-[#202329]/12 bg-white/40 px-4 py-5 backdrop-blur-[2px]"
          >
            <svg viewBox="0 0 400 300" className="mx-auto block w-full max-w-md" role="img" aria-label={em.alt}>
              <EmblemParts
                spec={em}
                emblemIndex={i}
                maskPrefix={`${baseId}-fb-${i}`}
                register={() => {}}
                staticStitched
              />
            </svg>
            <p
              className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#8a8d94]"
              style={{ fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace" }}
            >
              {tab.num}
            </p>
            <p
              className="mt-1 text-[17px] font-semibold text-[#202329]"
              style={{ fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)" }}
            >
              {tab.title}
            </p>
            <p
              className="mt-2 text-[15px] leading-relaxed text-[#4a4d54]"
              style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
            >
              {tab.description}
            </p>
          </article>
        )
      })}
    </div>
  )
}

export function Beat1Tabs({
  activeTab,
  onSelect,
  className,
}: {
  activeTab: number
  onSelect: (index: number) => void
  className?: string
}) {
  return (
    <div className={clsx('mt-6 space-y-2', className)} role="tablist" aria-label="What we do">
      {BEAT1_TABS.map((tab, i) => {
        const selected = activeTab === i
        return (
          <button
            key={tab.num}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(i)}
            className={clsx(
              'w-full rounded-sm px-3 py-2.5 text-left transition-colors',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123D80]',
            )}
            style={{
              boxShadow: selected ? 'inset 3px 0 0 #B51224' : 'inset 3px 0 0 transparent',
              backgroundColor: selected ? 'rgba(255,255,255,0.35)' : 'transparent',
            }}
          >
            <span
              className="block text-[10px] uppercase tracking-[0.14em] text-[#8a8d94]"
              style={{ fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace" }}
            >
              {tab.num}
            </span>
            <span
              className="mt-0.5 block text-[15px] font-semibold text-[#202329]"
              style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
            >
              {tab.title}
            </span>
            {selected ? (
              <span
                className="mt-1.5 block text-[14px] leading-snug text-[#4a4d54]"
                style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
              >
                {tab.description}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}