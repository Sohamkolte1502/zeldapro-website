import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SERVICES, type Blueprint, type BPNode } from '../../data/blueprints'

// SVG user units. The sheet scales to its container width.
const W = 1000
const H = 560
const NW = 160
const NH = 88
const GAP = 40
const X0 = 20
const TOP = 70
const REGION = 330
const ROW_GAP = 18
const BAND_Y = 430
const BAND_H = 110

const COLS = ['SOURCES', 'DATA', 'INTELLIGENCE', 'AGENTS', 'EXPERIENCE']
const COL_TONE = ['ink', 'blue', 'red', 'red', 'ink'] as const

function colX(c: number) {
  return X0 + c * (NW + GAP)
}

function wrap(text: string, max = 15): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    if (line && (line + ' ' + w).length > max) {
      lines.push(line)
      line = w
    } else {
      line = line ? line + ' ' + w : w
    }
  }
  if (line) lines.push(line)
  return lines
}

function layout(bp: Blueprint) {
  const byCol: BPNode[][] = [[], [], [], [], []]
  bp.nodes.forEach((n) => byCol[n.col].push(n))
  const pos = new Map<string, { x: number; y: number }>()
  byCol.forEach((list, c) => {
    const total = list.length * NH + (list.length - 1) * ROW_GAP
    const y0 = TOP + (REGION - total) / 2
    list.forEach((n, i) => pos.set(n.id, { x: colX(c), y: y0 + i * (NH + ROW_GAP) }))
  })
  return pos
}

const rectPath = (x: number, y: number, w: number, h: number) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`

interface Props {
  blueprint: Blueprint
  activeId: string | null
  onActive: (id: string | null) => void
}

export default function BlueprintSheet({ blueprint: bp, activeId, onActive }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pos = layout(bp)
  const active = bp.nodes.find((n) => n.id === activeId) ?? null
  const activeSvc = active?.service ? SERVICES[active.service] : null

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        gsap.set(q('.bp-outline, .bp-edge'), { strokeDashoffset: 0 })
        gsap.set(q('.bp-label, .bp-head, .bp-dot, .bp-band-item, .bp-dim'), { opacity: 1 })
        return
      }
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
      tl.to(q('.bp-dim'), { opacity: 1, duration: 0.4 }, 0)
      tl.to(q('.bp-head'), { opacity: 1, duration: 0.4, stagger: 0.05 }, 0.05)
      for (let c = 0; c < 5; c++) {
        const at = 0.25 + c * 0.6
        tl.to(q(`.bp-n-c${c} .bp-outline`), { strokeDashoffset: 0, duration: 0.5, stagger: 0.08 }, at)
        tl.to(q(`.bp-n-c${c} .bp-label`), { opacity: 1, duration: 0.35, stagger: 0.08 }, at + 0.25)
        if (c > 0) {
          tl.to(q(`.bp-e-c${c}`), { strokeDashoffset: 0, duration: 0.55, stagger: 0.04 }, at - 0.3)
          tl.to(q(`.bp-dot-c${c}`), { opacity: 1, duration: 0.2, stagger: 0.04 }, at + 0.2)
        }
      }
      tl.to(q('.bp-band-outline'), { strokeDashoffset: 0, duration: 0.6 }, 2.9)
      tl.to(q('.bp-band-item'), { opacity: 1, duration: 0.3, stagger: 0.1 }, 3.2)
    },
    { scope: rootRef, dependencies: [bp.id] },
  )

  return (
    <figure className="bp" ref={rootRef}>
      <div className="bp-scroll">
        <svg
          className="bp-svg"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`System blueprint: ${bp.goal}`}
        >
          <g key={bp.id}>
            {/* dimension line */}
            <g className="bp-dim" style={{ opacity: 0 }}>
              <path className="bp-dim-line" d={`M${X0} 16H${W - X0}M${X0} 10V22M${W - X0} 10V22`} />
              <rect x={W / 2 - 64} y={9} width={128} height={14} fill="var(--bp-paper)" />
              <text className="bp-mono" x={W / 2} y={19} textAnchor="middle">
                END-TO-END SYSTEM
              </text>
            </g>

            {/* column heads */}
            {COLS.map((label, c) => (
              <g className="bp-head" key={label} style={{ opacity: 0 }}>
                <rect className={`bp-sq tone-${COL_TONE[c]}`} x={colX(c)} y={42} width={6} height={6} />
                <text className="bp-mono bp-head-text" x={colX(c) + 14} y={49}>
                  {`0${c + 1}  ${label}`}
                </text>
                <path className="bp-head-rule" d={`M${colX(c)} 58H${colX(c) + NW}`} />
              </g>
            ))}

            {/* edges first so nodes sit on top */}
            {bp.edges.map(([a, b]) => {
              const na = bp.nodes.find((n) => n.id === a)!
              const nb = bp.nodes.find((n) => n.id === b)!
              const pa = pos.get(a)!
              const pb = pos.get(b)!
              const x1 = pa.x + NW
              const y1 = pa.y + NH / 2
              const x2 = pb.x
              const y2 = pb.y + NH / 2
              const xm = (x1 + x2) / 2
              const d = y1 === y2 ? `M${x1} ${y1}H${x2}` : `M${x1} ${y1}H${xm}V${y2}H${x2}`
              const on = activeId === a || activeId === b
              return (
                <g key={`${a}-${b}`}>
                  <path
                    className={`bp-edge bp-e-c${nb.col}${on ? ' is-on' : ''}`}
                    d={d}
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1}
                    data-from={na.id}
                  />
                  <circle
                    className={`bp-dot bp-dot-c${nb.col}${on ? ' is-on' : ''}`}
                    cx={x2}
                    cy={y2}
                    r={2.6}
                    style={{ opacity: 0 }}
                  />
                </g>
              )
            })}

            {/* nodes */}
            {bp.nodes.map((n) => {
              const p = pos.get(n.id)!
              const lines = wrap(n.title)
              const svc = n.service ? SERVICES[n.service] : null
              const isOn = activeId === n.id
              return (
                <g
                  key={n.id}
                  className={`bp-node bp-n-c${n.col} kind-${n.kind}${isOn ? ' is-on' : ''}`}
                  tabIndex={0}
                  role="button"
                  aria-label={n.title}
                  onMouseEnter={() => onActive(n.id)}
                  onMouseLeave={() => onActive(null)}
                  onFocus={() => onActive(n.id)}
                  onBlur={() => onActive(null)}
                  onClick={() => onActive(isOn ? null : n.id)}
                >
                  <path
                    className="bp-outline"
                    d={rectPath(p.x, p.y, NW, NH)}
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1}
                  />
                  <g className="bp-label" style={{ opacity: 0 }}>
                    <path className="bp-fill" d={rectPath(p.x, p.y, NW, NH)} />
                    <rect className="bp-corner" x={p.x + 12} y={p.y + 12} width={5} height={5} />
                    <text className="bp-title" x={p.x + 24} y={p.y + 25}>
                      {lines.map((ln, i) => (
                        <tspan key={i} x={p.x + 24} dy={i === 0 ? 0 : 16.5}>
                          {ln}
                        </tspan>
                      ))}
                    </text>
                    <path className="bp-sep" d={`M${p.x + 12} ${p.y + NH - 26}H${p.x + NW - 12}`} />
                    <text className="bp-mono bp-tag" x={p.x + 12} y={p.y + NH - 11}>
                      {svc ? svc.short : 'YOUR DATA'}
                    </text>
                  </g>
                </g>
              )
            })}

            {/* trust band */}
            <path
              className="bp-band-outline"
              d={rectPath(X0, BAND_Y, W - 2 * X0, BAND_H)}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
            <g className="bp-band-item" style={{ opacity: 0 }}>
              <text className="bp-mono bp-band-label" x={X0 + 16} y={BAND_Y + 26}>
                TRUST & GOVERNANCE · APPLIES TO EVERY LAYER
              </text>
            </g>
            {bp.trust.map((t, i) => (
              <g className="bp-band-item" key={t} style={{ opacity: 0 }}>
                <rect className="bp-sq tone-ink" x={X0 + 16 + i * 310} y={BAND_Y + 58} width={6} height={6} />
                <text className="bp-title bp-trust" x={X0 + 30 + i * 310} y={BAND_Y + 65}>
                  {t}
                </text>
                <text className="bp-mono bp-tag" x={X0 + 30 + i * 310} y={BAND_Y + 86}>
                  {SERVICES.security.short}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>

      <figcaption className="bp-foot">
        <div className="bp-readout" aria-live="polite">
          {active ? (
            <>
              <div className="bp-ro-kicker">{`0${active.col + 1} · ${COLS[active.col]}`}</div>
              <div className="bp-ro-title">{active.title}</div>
              <p>{active.note ?? 'Existing data your business already holds.'}</p>
              {activeSvc && (
                <Link className="bp-ro-link" to={activeSvc.href}>
                  {activeSvc.full} →
                </Link>
              )}
            </>
          ) : (
            <>
              <div className="bp-ro-kicker">HOW IT WORKS</div>
              <p>{bp.summary}</p>
              <p className="bp-ro-hint">Hover or tap any block to see what it does.</p>
            </>
          )}
        </div>
        <div className="bp-titleblock">
          <dl>
            <div>
              <dt>Sector</dt>
              <dd>{bp.sector}</dd>
            </div>
            <div>
              <dt>Objective</dt>
              <dd>{bp.goal}</dd>
            </div>
            <div>
              <dt>Sheet</dt>
              <dd>A-01 · REV 01</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Illustrative example</dd>
            </div>
          </dl>
          <Link
            className="bp-cta"
            to={`/contact?blueprint=${bp.id}#contact-form`}
          >
            Send this blueprint to Zeldapro →
          </Link>
        </div>
      </figcaption>
    </figure>
  )
}
