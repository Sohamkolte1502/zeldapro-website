import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useId, useMemo, useRef } from 'react'
import {
  SPOTLIGHT_BEAM_HALF_W_NARROW,
  SPOTLIGHT_BEAM_ORIGIN,
  SPOTLIGHT_CAPTION,
  SPOTLIGHT_CHOSEN_TILES,
  SPOTLIGHT_CHOSEN_ICON_SIZE,
  SPOTLIGHT_COLORS,
  SPOTLIGHT_GOLD_BEAM_OPACITY,
  SPOTLIGHT_GRID,
  SPOTLIGHT_ORB,
  SPOTLIGHT_SCAN_OPACITY,
  SPOTLIGHT_SCAN_X0,
  SPOTLIGHT_SCAN_X1,
  allSpotlightTiles,
  chosenTask,
  chosenTileKey,
  spotlightBeamPoints,
  spotlightChosenLinkPath,
  spotlightGridGuideSegments,
  spotlightScanPoints,
  spotlightTileCenter,
  spotlightTileLayout,
} from '../../data/heroSpotlight'

type HeroSpotlightProps = {
  paused: boolean
  staticState: boolean
  layout: 'desktop' | 'stacked'
}

function TaskIcon({ task, x, y, size }: { task: 'forecast' | 'review' | 'approve'; x: number; y: number; size: number }) {
  const s = size
  const stroke = 'rgba(255,255,255,0.78)'
  const sw = size >= 22 ? 1.75 : 1.35
  if (task === 'forecast') {
    return (
      <g transform={`translate(${x - s / 2} ${y - s / 2})`} stroke={stroke} fill="none" strokeWidth={sw} strokeLinecap="round">
        <polyline points={`4,${s - 6} 10,${s - 14} 16,${s - 10} ${s - 4},${s - 18}`} />
        <line x1="4" y1={s - 6} x2={s - 4} y2={s - 6} />
      </g>
    )
  }
  if (task === 'review') {
    return (
      <g transform={`translate(${x - s / 2} ${y - s / 2})`} stroke={stroke} fill="none" strokeWidth={sw} strokeLinecap="round">
        <rect x="5" y="4" width="12" height="16" rx="2" />
        <line x1="8" y1="9" x2="14" y2="9" />
        <line x1="8" y1="13" x2="12" y2="13" />
        <circle cx="17" cy="15" r="4.5" />
        <line x1="20" y1="18" x2="23" y2="21" />
      </g>
    )
  }
  return (
    <g transform={`translate(${x - s / 2} ${y - s / 2})`} stroke={stroke} fill="none" strokeWidth={sw} strokeLinecap="round">
      <circle cx={s / 2} cy={s / 2} r="9" />
      <polyline points={`${s / 2 - 4},${s / 2} ${s / 2 - 1},${s / 2 + 4} ${s / 2 + 5},${s / 2 - 3}`} />
    </g>
  )
}

export function HeroSpotlight({ paused, staticState, layout }: HeroSpotlightProps) {
  const rawId = useId().replace(/:/g, '')
  const idPrefix = `hnsp-${rawId}`
  const root = useRef<SVGSVGElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const tiles = useMemo(() => allSpotlightTiles(), [])
  const linkPath = useMemo(() => spotlightChosenLinkPath(), [])
  const guideSegments = useMemo(() => spotlightGridGuideSegments(), [])
  const linkLen = useMemo(() => {
    let len = 0
    for (let i = 1; i < SPOTLIGHT_CHOSEN_TILES.length; i += 1) {
      const a = spotlightTileCenter(SPOTLIGHT_CHOSEN_TILES[i - 1].row, SPOTLIGHT_CHOSEN_TILES[i - 1].col, true)
      const b = spotlightTileCenter(SPOTLIGHT_CHOSEN_TILES[i].row, SPOTLIGHT_CHOSEN_TILES[i].col, true)
      len += Math.hypot(b.x - a.x, b.y - a.y)
    }
    return len
  }, [])

  useGSAP(
    () => {
      const svg = root.current
      if (!svg || staticState) {
        timeline.current = null
        return
      }

      const scan = svg.querySelector<SVGPolygonElement>('[data-spotlight-scan]')
      const scanGrad = svg.querySelector<SVGLinearGradientElement>('[data-spotlight-scan-grad]')
      const goldBeams = [...svg.querySelectorAll<SVGPolygonElement>('[data-spotlight-gold-beam]')]
      const goldGrads = [...svg.querySelectorAll<SVGLinearGradientElement>('[data-spotlight-gold-grad]')]
      const tilesRoot = svg.querySelector('[data-spotlight-tiles]')
      const caption = svg.querySelector('[data-spotlight-caption]')
      const orbScan = svg.querySelector('[data-spotlight-orb-scan]')
      const scanBand = svg.querySelector('[data-spotlight-scan-band]')
      const link = svg.querySelector<SVGPathElement>('[data-spotlight-link]')

      const chosenEls = SPOTLIGHT_CHOSEN_TILES.map((t) =>
        svg.querySelector(`[data-spotlight-tile="${chosenTileKey(t.row, t.col)}"]`),
      )

      const scanState = { x: SPOTLIGHT_SCAN_X0, half: 232, opacity: SPOTLIGHT_SCAN_OPACITY }
      const applyScan = () => {
        scan?.setAttribute('points', spotlightScanPoints(scanState.x, scanState.half))
        scanGrad?.setAttribute('x2', String(scanState.x))
        scanGrad?.setAttribute('y2', String(SPOTLIGHT_GRID.backY))
        scan?.setAttribute('opacity', String(scanState.opacity))
        scanBand?.setAttribute('x', String(scanState.x - 52))
        scanBand?.setAttribute('opacity', String(scanState.opacity * 0.85))
      }

      const setGoldBeam = (i: number, opacity: number) => {
        const beam = goldBeams[i]
        const grad = goldGrads[i]
        if (!beam || !grad) return
        const c = SPOTLIGHT_CHOSEN_TILES[i]
        const target = spotlightTileCenter(c.row, c.col, true)
        beam.setAttribute('points', spotlightBeamPoints(target.x, target.y, SPOTLIGHT_BEAM_HALF_W_NARROW))
        grad?.setAttribute('x2', String(target.x))
        grad?.setAttribute('y2', String(target.y))
        beam.setAttribute('opacity', String(opacity))
      }

      tilesRoot?.classList.add('hn-spotlight-tiles--base')
      tilesRoot?.classList.remove('hn-spotlight-tiles--dim', 'hn-spotlight-tiles--hold')
      chosenEls.forEach((el) => el?.classList.remove('is-lit'))
      goldBeams.forEach((b) => b.setAttribute('opacity', '0'))
      link?.setAttribute('stroke-dashoffset', String(linkLen))
      link?.setAttribute('opacity', '0')
      caption?.setAttribute('opacity', '0')
      applyScan()
      gsap.set(orbScan, { attr: { opacity: 0.35 } })

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.5 })
      timeline.current = tl

      tl.to(scanState, {
        x: SPOTLIGHT_SCAN_X1,
        duration: 3,
        ease: 'none',
        onUpdate: applyScan,
        onStart: () => {
          scanState.opacity = SPOTLIGHT_SCAN_OPACITY
          scanState.x = SPOTLIGHT_SCAN_X0
          applyScan()
        },
      })

      tl.to(
        orbScan,
        { attr: { opacity: 0.65 }, duration: 1.5, yoyo: true, repeat: 1, ease: 'sine.inOut' },
        0,
      )

      tl.to(scanState, { opacity: 0, duration: 0.35, ease: 'sine.in' }, 3)
      tl.add(() => {
        tilesRoot?.classList.add('hn-spotlight-tiles--dim')
      }, 3)

      SPOTLIGHT_CHOSEN_TILES.forEach((_tile, i) => {
        const at = 5 + i * 0.52
        const el = chosenEls[i]
        const click = el?.querySelector('[data-spotlight-click]')
        const beamOpacity = { v: 0 }

        tl.to(
          beamOpacity,
          {
            v: SPOTLIGHT_GOLD_BEAM_OPACITY,
            duration: 0.42,
            ease: 'power2.out',
            onUpdate: () => setGoldBeam(i, beamOpacity.v),
          },
          at,
        )

        tl.add(() => el?.classList.add('is-lit'), at + 0.12)

        if (click) {
          tl.fromTo(
            click,
            { scale: 1 },
            {
              scale: 1.14,
              duration: 0.22,
              yoyo: true,
              repeat: 1,
              transformOrigin: 'center',
              transformBox: 'fill-box',
              ease: 'power2.out',
            },
            at + 0.12,
          )
        }
      })

      const linkProxy = { offset: linkLen }
      tl.set(link, { attr: { opacity: 0.95 } }, 6.55)
      tl.to(
        linkProxy,
        {
          offset: 0,
          duration: 0.65,
          ease: 'power2.out',
          onUpdate: () => link?.setAttribute('stroke-dashoffset', String(linkProxy.offset)),
        },
        6.55,
      )

      tl.to(caption, { attr: { opacity: 0.78 }, duration: 0.8, ease: 'sine.out' }, 6.85)
      tl.add(() => tilesRoot?.classList.add('hn-spotlight-tiles--hold'), 6.55)

      tl.to({}, { duration: 4 })

      tl.add(() => {
        chosenEls.forEach((el) => el?.classList.remove('is-lit'))
        tilesRoot?.classList.remove('hn-spotlight-tiles--dim', 'hn-spotlight-tiles--hold')
        tilesRoot?.classList.add('hn-spotlight-tiles--base')
        caption?.setAttribute('opacity', '0')
        scanState.x = SPOTLIGHT_SCAN_X0
        scanState.half = 232
        scanState.opacity = SPOTLIGHT_SCAN_OPACITY
        applyScan()
        goldBeams.forEach((b) => b.setAttribute('opacity', '0'))
        link?.setAttribute('stroke-dashoffset', String(linkLen))
        link?.setAttribute('opacity', '0')
        gsap.set(orbScan, { attr: { opacity: 0.35 } })
      })

      return () => {
        tl.kill()
        timeline.current = null
      }
    },
    { scope: root, dependencies: [staticState, linkLen] },
  )

  useEffect(() => {
    timeline.current?.paused(paused)
    const svg = root.current
    if (!svg) return
    if (paused || staticState) svg.pauseAnimations()
    else svg.unpauseAnimations()
  }, [paused, staticState])

  return (
    <svg
      ref={root}
      className={[
        'hn-hero-spotlight',
        'hn-hero-intro-spotlight',
        layout === 'stacked' ? 'hn-hero-spotlight--stacked' : 'hn-hero-spotlight--desktop',
        staticState ? 'hn-hero-spotlight--static' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      viewBox="0 0 600 520"
      preserveAspectRatio="xMidYMid meet"
      overflow="hidden"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${idPrefix}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e0c28" />
          <stop offset="55%" stopColor="#1a1448" />
          <stop offset="100%" stopColor="#2a1f62" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-horizon`} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="rgba(186,156,255,0.28)" />
          <stop offset="100%" stopColor="rgba(186,156,255,0)" />
        </radialGradient>
        <linearGradient
          id={`${idPrefix}-scan-grad`}
          data-spotlight-scan-grad
          gradientUnits="userSpaceOnUse"
          x1={SPOTLIGHT_BEAM_ORIGIN.x}
          y1={SPOTLIGHT_BEAM_ORIGIN.y}
          x2="300"
          y2={SPOTLIGHT_GRID.backY}
        >
          <stop offset="0%" stopColor={SPOTLIGHT_COLORS.scanNear} />
          <stop offset="100%" stopColor={SPOTLIGHT_COLORS.scanFar} />
        </linearGradient>
        {SPOTLIGHT_CHOSEN_TILES.map((t, i) => {
          const c = spotlightTileCenter(t.row, t.col, true)
          return (
            <linearGradient
              key={t.task}
              id={`${idPrefix}-gold-${i}`}
              data-spotlight-gold-grad
              gradientUnits="userSpaceOnUse"
              x1={SPOTLIGHT_BEAM_ORIGIN.x}
              y1={SPOTLIGHT_BEAM_ORIGIN.y}
              x2={c.x}
              y2={c.y}
            >
              <stop offset="0%" stopColor={SPOTLIGHT_COLORS.beamGoldNear} />
              <stop offset="100%" stopColor={SPOTLIGHT_COLORS.beamGoldFar} />
            </linearGradient>
          )
        })}
        <filter id={`${idPrefix}-beam-blur`} x="-40%" y="-20%" width="180%" height="140%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <filter id={`${idPrefix}-orb-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="600" height="520" fill={`url(#${idPrefix}-sky)`} />
      <rect width="600" height="520" fill={`url(#${idPrefix}-horizon)`} />

      <g className="hn-spotlight-grid-guides" opacity="0.9">
        {guideSegments.map((d, i) => (
          <path
            key={`guide-${i}`}
            d={d}
            fill="none"
            stroke={SPOTLIGHT_COLORS.gridLine}
            strokeWidth="1"
            strokeLinecap="round"
          />
        ))}
      </g>

      <g filter={`url(#${idPrefix}-beam-blur)`}>
        <rect
          data-spotlight-scan-band
          x={SPOTLIGHT_SCAN_X0 - 52}
          y={SPOTLIGHT_GRID.horizonY}
          width={104}
          height={SPOTLIGHT_GRID.backY - SPOTLIGHT_GRID.horizonY + 20}
          fill={`url(#${idPrefix}-scan-grad)`}
          opacity={0}
        />
        <polygon
          data-spotlight-scan
          points={spotlightScanPoints(SPOTLIGHT_SCAN_X0, 232)}
          fill={`url(#${idPrefix}-scan-grad)`}
          opacity={staticState ? 0 : SPOTLIGHT_SCAN_OPACITY}
        />
        {SPOTLIGHT_CHOSEN_TILES.map((t, i) => {
          const c = spotlightTileCenter(t.row, t.col, true)
          return (
            <polygon
              key={`beam-${t.task}`}
              data-spotlight-gold-beam
              points={spotlightBeamPoints(c.x, c.y, SPOTLIGHT_BEAM_HALF_W_NARROW)}
              fill={`url(#${idPrefix}-gold-${i})`}
              opacity={staticState ? 0.45 : 0}
            />
          )
        })}
      </g>

      <g
        data-spotlight-tiles
        className={
          staticState
            ? 'hn-spotlight-tiles hn-spotlight-tiles--static hn-spotlight-tiles--hold'
            : 'hn-spotlight-tiles hn-spotlight-tiles--base'
        }
      >
        {tiles.map(({ row, col }) => {
          const task = chosenTask(row, col)
          const chosen = task !== null
          const layout = spotlightTileLayout(row, col, chosen)
          const key = chosenTileKey(row, col)
          const lit = staticState && chosen
          const cx = layout.x + layout.width / 2
          const cy = layout.y + layout.height / 2
          const iconSize = chosen ? SPOTLIGHT_CHOSEN_ICON_SIZE : 12 * layout.depth
          return (
            <g
              key={key}
              data-spotlight-tile={key}
              className={['hn-spotlight-tile', chosen ? 'hn-spotlight-tile--chosen' : '', lit ? 'is-lit' : '']
                .filter(Boolean)
                .join(' ')}
            >
              <g data-spotlight-click style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect
                  x={layout.x}
                  y={layout.y}
                  width={layout.width}
                  height={layout.height}
                  rx={6 * layout.depth}
                  className="hn-spotlight-tile__shape"
                />
              </g>
              {task ? (
                <>
                  <TaskIcon task={task} x={cx} y={cy - 4} size={iconSize} />
                  <text
                    x={cx}
                    y={layout.y + layout.height - 5}
                    textAnchor="middle"
                    className="hn-spotlight-tile__label"
                    opacity={lit ? 0.92 : 0.45}
                  >
                    {SPOTLIGHT_CHOSEN_TILES.find((c) => c.task === task)?.label}
                  </text>
                </>
              ) : null}
            </g>
          )
        })}
      </g>

      <path
        data-spotlight-link
        d={linkPath}
        fill="none"
        stroke={SPOTLIGHT_COLORS.chain}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={linkLen}
        strokeDashoffset={staticState ? 0 : linkLen}
        opacity={staticState ? 0.92 : 0}
      />

      <g className="hn-spotlight-orb" style={{ willChange: 'transform' }}>
        <circle
          data-spotlight-orb-scan
          cx={SPOTLIGHT_ORB.x}
          cy={SPOTLIGHT_ORB.y}
          r={SPOTLIGHT_ORB.haloR + 18}
          fill={SPOTLIGHT_COLORS.orbGlow}
          opacity={staticState ? 0.25 : 0.35}
        />
        <circle
          cx={SPOTLIGHT_ORB.x}
          cy={SPOTLIGHT_ORB.y}
          r={SPOTLIGHT_ORB.haloR}
          fill={SPOTLIGHT_COLORS.orbHalo}
          opacity="0.6"
          filter={`url(#${idPrefix}-orb-glow)`}
        />
        <g
          className={staticState ? undefined : 'hn-spotlight-ring'}
          style={{ transformOrigin: `${SPOTLIGHT_ORB.x}px ${SPOTLIGHT_ORB.y}px`, transformBox: 'fill-box' }}
        >
          <circle
            cx={SPOTLIGHT_ORB.x}
            cy={SPOTLIGHT_ORB.y}
            r={SPOTLIGHT_ORB.ringR}
            fill="none"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="1.2"
            strokeDasharray="5 7"
          />
        </g>
        <circle cx={SPOTLIGHT_ORB.x} cy={SPOTLIGHT_ORB.y} r={SPOTLIGHT_ORB.coreR} fill={SPOTLIGHT_COLORS.orbCore} />
        <circle cx={SPOTLIGHT_ORB.x} cy={SPOTLIGHT_ORB.y} r={SPOTLIGHT_ORB.centreR} fill={SPOTLIGHT_COLORS.orbCentre} />
      </g>

      <text
        data-spotlight-caption
        x="300"
        y="502"
        textAnchor="middle"
        className="hn-spotlight-caption"
        opacity={staticState ? 0.72 : 0}
      >
        {SPOTLIGHT_CAPTION}
      </text>
    </svg>
  )
}