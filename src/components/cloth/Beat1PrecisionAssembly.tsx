import clsx from 'clsx'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { scrollState } from './scrollState'

const RED = '#B51224'
const BLUE = '#123D80'
const GRAPHITE = '#202329'
const WARM = '#F7F7F4'

function seg(a: number, b: number, t: number): number {
  return Math.max(0, Math.min(1, (t - a) / (b - a)))
}

function ease(t: number): number {
  return t * t * (3 - 2 * t)
}

export function beat1Progress(story: number, beat1: readonly [number, number]): number {
  return seg(beat1[0], beat1[1], story)
}

type Scenario = {
  tab: string
  input: string
  resolutions: readonly [string, string]
  metrics: readonly string[]
  aiTags: readonly string[]
  serviceTags: readonly string[]
  planes: readonly { title: string; detail: string }[]
  showDefectBox?: boolean
}

const SCENARIOS: readonly Scenario[] = [
  {
    tab: '01 Copilots & RAG',
    input: '“What’s our escalation path for vendor onboarding?”',
    resolutions: [
      'Grounded answer with policy citations and access tier.',
      'Draft routed to compliance when confidence is below threshold.',
    ],
    metrics: ['Sub-3s p95', 'Source-linked', 'Audit logged'],
    aiTags: ['Enterprise Generative AI', 'Agentic Workflow Systems'],
    serviceTags: [
      'Generative & Agentic AI Engineering',
      'Data Engineering & Analytics',
      'Cybersecurity & Trust Engineering',
    ],
    planes: [
      { title: 'Data / Ingestion', detail: 'Connectors, chunking, retrieval index' },
      { title: 'Cloud / Edge Runtime', detail: 'Governed APIs, model routing' },
      { title: 'Security / Ops', detail: 'Access rules, logging, review gates' },
    ],
  },
  {
    tab: '02 Factory Vision',
    input: 'Line 4 · Weld seam · Frame 1842',
    resolutions: [
      'Defect class: incomplete fusion — hold lot, notify QA lead.',
      'Overlay stored with batch ID for traceability.',
    ],
    metrics: ['98.2% recall', '<120ms edge', 'Lot traceable'],
    aiTags: ['Computer Vision', 'Industrial & IoT Intelligence'],
    serviceTags: [
      'IoT, IIoT & Digital Systems',
      'Cloud, DevOps & Platform Engineering',
      'Cybersecurity & Trust Engineering',
    ],
    planes: [
      { title: 'Data / Ingestion', detail: 'Camera streams, edge buffers' },
      { title: 'Cloud / Edge Runtime', detail: 'On-line inference, MLOps' },
      { title: 'Security / Ops', detail: 'Plant network segmentation, monitoring' },
    ],
    showDefectBox: true,
  },
  {
    tab: '03 AI Products',
    input: 'User session · feature flags · usage tier',
    resolutions: [
      'Personalised assistant surface inside the product shell.',
      'Usage metered with entitlement checks before model calls.',
    ],
    metrics: ['Multi-tenant', 'SLA-backed', 'Shippable'],
    aiTags: ['AI-enabled Digital Products', 'Predictive & Decision Intelligence'],
    serviceTags: [
      'Application & Platform Development',
      'Cloud, DevOps & Platform Engineering',
      'Managed Technology & Support',
    ],
    planes: [
      { title: 'Data / Ingestion', detail: 'Product events, feature store' },
      { title: 'Cloud / Edge Runtime', detail: 'Scalable APIs, CI/CD' },
      { title: 'Security / Ops', detail: 'Identity, billing hooks, observability' },
    ],
  },
] as const

const SNAP = {
  ai: 90,
  half: 50,
  xray: 38,
} as const

function DefectBoxGraphic() {
  return (
    <svg viewBox="0 0 120 72" className="mt-2 h-14 w-[7.5rem] shrink-0" aria-hidden>
      <rect x="8" y="8" width="104" height="56" fill="none" stroke={GRAPHITE} strokeWidth="0.75" opacity="0.35" />
      <rect x="52" y="28" width="28" height="18" fill="none" stroke={RED} strokeWidth="1.25" strokeDasharray="3 2" />
      <line x1="52" y1="28" x2="44" y2="20" stroke={RED} strokeWidth="0.75" />
      <line x1="80" y1="46" x2="88" y2="54" stroke={RED} strokeWidth="0.75" />
    </svg>
  )
}

type Props = {
  variant: 'live' | 'fallback'
  beat1Opacity?: number
  beat1Range: readonly [number, number]
}

export function Beat1PrecisionAssembly({ variant, beat1Opacity = 1, beat1Range }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [domain, setDomain] = useState(0)
  const [cut, setCut] = useState(variant === 'fallback' ? 50 : 76)
  const userTouched = useRef(false)
  const sweepStarted = useRef(false)
  const sweepDone = useRef(variant === 'fallback')
  const dragging = useRef(false)

  const scenario = SCENARIOS[domain]!

  const markInteracted = useCallback(() => {
    userTouched.current = true
    sweepDone.current = true
  }, [])

  const snapTo = useCallback(
    (v: number) => {
      markInteracted()
      setCut(v)
    },
    [markInteracted],
  )

  const onDividerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      markInteracted()
      setCut((c) => Math.max(10, c - 2))
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      markInteracted()
      setCut((c) => Math.min(90, c + 2))
    }
  }

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return
      const r = stage.getBoundingClientRect()
      const pct = ((e.clientX - r.left) / r.width) * 100
      setCut(Math.max(10, Math.min(90, pct)))
    }
    const onUp = () => {
      dragging.current = false
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  useEffect(() => {
    if (variant !== 'live') return
    let raf = 0
    let sweepT0 = 0
    const tick = () => {
      const bp = beat1Progress(scrollState.story, beat1Range)
      if (!userTouched.current && !sweepDone.current && bp > 0.06) {
        if (!sweepStarted.current) {
          sweepStarted.current = true
          sweepT0 = performance.now()
        }
        const elapsed = performance.now() - sweepT0
        const t = Math.min(1, elapsed / 800)
        setCut(76 + (50 - 76) * ease(t))
        if (t >= 1) sweepDone.current = true
      }
      const wrap = wrapRef.current
      if (wrap) {
        const settle = ease(seg(0, 0.14, bp))
        wrap.style.opacity = String(settle * beat1Opacity)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [variant, beat1Opacity, beat1Range])

  const gridAi = {
    backgroundImage: `linear-gradient(rgba(32,35,41,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(32,35,41,0.04) 1px, transparent 1px)`,
    backgroundSize: '24px 24px',
  }
  const gridSvc = {
    backgroundImage: `linear-gradient(rgba(18,61,128,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(18,61,128,0.06) 1px, transparent 1px)`,
    backgroundSize: '24px 24px',
  }

  return (
    <div
      ref={wrapRef}
      className="flex h-full w-full max-h-[min(70svh,540px)] flex-col justify-center py-2"
      style={{ opacity: variant === 'fallback' ? 1 : 0 }}
    >
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Scenario">
          {SCENARIOS.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              role="tab"
              aria-selected={domain === i}
              onClick={() => {
                markInteracted()
                setDomain(i)
              }}
              className={clsx(
                'rounded-sm border px-2 py-1 text-[11px] tracking-tight transition-colors',
                domain === i
                  ? 'border-[#202329]/25 bg-white text-[#202329]'
                  : 'border-transparent text-[#4a4d54] hover:border-[#202329]/12 hover:bg-white/80',
              )}
              style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
            >
              {s.tab}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {(
            [
              ['AI Layer', SNAP.ai],
              ['50/50', SNAP.half],
              ['X-Ray', SNAP.xray],
            ] as const
          ).map(([label, val]) => (
            <button
              key={label}
              type="button"
              onClick={() => snapTo(val)}
              className="rounded-sm border border-[#202329]/12 bg-white/90 px-2 py-1 text-[10px] uppercase tracking-wide text-[#4a4d54] hover:border-[#202329]/22"
              style={{ fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace" }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative min-h-[min(52svh,420px)] flex-1 overflow-hidden border border-[#202329]/15 bg-white"
      >
        <div
          className="absolute inset-0 pl-[38%] pr-4 py-4 text-right"
          style={{ ...gridSvc, backgroundColor: '#F2F5FA' }}
        >
          <p
            className="text-[10px] font-medium uppercase tracking-[0.14em]"
            style={{ color: BLUE, fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace" }}
          >
            Services · How we build it
          </p>
          <ul className="mt-3 space-y-2">
            {scenario.planes.map((p) => (
              <li key={p.title}>
                <p
                  className="text-[11px] font-semibold text-[#202329]"
                  style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
                >
                  {p.title}
                </p>
                <p
                  className="text-[10px] text-[#4a4d54]"
                  style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
                >
                  {p.detail}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap justify-end gap-1">
            {scenario.serviceTags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border px-1.5 py-0.5 text-[9px] text-[#202329]"
                style={{ borderColor: `${BLUE}44`, backgroundColor: 'rgba(18,61,128,0.06)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="absolute inset-0 px-4 py-4"
          style={{ clipPath: `inset(0 ${100 - cut}% 0 0)`, backgroundColor: '#FFFFFF', ...gridAi }}
        >
          <p
            className="text-[10px] font-medium uppercase tracking-[0.14em]"
            style={{ color: RED, fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace" }}
          >
            AI Solutions · What we build
          </p>
          <p
            className="mt-2 text-[11px] text-[#4a4d54]"
            style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
          >
            Signal · {scenario.input}
          </p>
          <ul className="mt-2 space-y-1">
            {scenario.resolutions.map((r) => (
              <li
                key={r}
                className="text-[11px] leading-snug text-[#202329]"
                style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
              >
                — {r}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap gap-2">
            {scenario.metrics.map((m) => (
              <span
                key={m}
                className="text-[10px] tabular-nums text-[#4a4d54]"
                style={{ fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace" }}
              >
                {m}
              </span>
            ))}
          </div>
          {scenario.showDefectBox ? <DefectBoxGraphic /> : null}
          <div className="mt-2 flex flex-wrap gap-1">
            {scenario.aiTags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border px-1.5 py-0.5 text-[9px] text-[#202329]"
                style={{ borderColor: `${RED}44`, backgroundColor: 'rgba(181,18,36,0.05)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="absolute top-0 bottom-0 z-20 w-0 -translate-x-1/2 cursor-col-resize"
          style={{ left: `${cut}%` }}
          onPointerDown={(e) => {
            markInteracted()
            dragging.current = true
            ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
          }}
        >
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#202329]/20" />
          <button
            type="button"
            tabIndex={0}
            aria-label="Adjust AI and services split"
            aria-valuenow={Math.round(cut)}
            aria-valuemin={10}
            aria-valuemax={90}
            onKeyDown={onDividerKeyDown}
            className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#202329]/18 shadow-sm"
            style={{ backgroundColor: WARM }}
          >
            <span className="text-[11px] font-semibold leading-none" style={{ color: RED }}>
              &lt;
            </span>
            <span className="mx-px text-[#202329]/25">|</span>
            <span className="text-[11px] font-semibold leading-none" style={{ color: BLUE }}>
              &gt;
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
