import {
  Fragment,
  useId,
  useMemo,
  useState,
  type FC,
  type HTMLAttributes,
} from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import clsx from 'clsx'

export interface EmotionSegment {
  id: string
  label: string
  value: number
  maxValue?: number
  /**
   * Optional explicit radial ratio (0..1) between innerRadius and maxFillRadius
   * to preserve exact visual proportions when needed.
   */
  fillRatio?: number
  /**
   * Optional custom fill color for this segment's active wedge.
   */
  color?: string
}

export interface EmotionWheelProps extends HTMLAttributes<HTMLDivElement> {
  segments?: EmotionSegment[]
  maxValue?: number
  size?: number
  className?: string
  /** Controlled selected segment id */
  activeId?: string | null
  /** Uncontrolled initial selected segment id */
  defaultActiveId?: string | null
  /** Enable depth-of-field blur & dim shade on non-active wedges during hover/selection */
  enableBlurShade?: boolean
  /** Enable spring-physics morphing on mount, hover, selection, and data updates */
  enableMorphMotion?: boolean
  /** Show a morphing center readout when a segment is hovered or selected */
  showCenterReadout?: boolean
  /** Staggered scale-from-center entrance (flower bloom) on first paint */
  entranceBloom?: boolean
  /** When false with entranceBloom, petals stay closed until the section is in view */
  entranceActive?: boolean
  onSegmentSelect?: (segment: EmotionSegment | null) => void
  onSegmentHover?: (segment: EmotionSegment | null) => void
}

export const DEFAULT_EMOTION_SEGMENTS: EmotionSegment[] = [
  { id: 'happiness', label: 'Happiness', value: 12, fillRatio: 1.0 },
  { id: 'awe', label: 'Awe', value: 10, fillRatio: 0.8656 },
  { id: 'admiration', label: 'Admiration', value: 5, fillRatio: 0.7352 },
  { id: 'surprise', label: 'Surprise', value: 12, fillRatio: 1.0 },
  { id: 'sadness', label: 'Sadness', value: 6, fillRatio: 0.7352 },
  { id: 'fear', label: 'Fear', value: 4, fillRatio: 0.5494 },
  { id: 'anger', label: 'Anger', value: 2, fillRatio: 0.3794 },
  { id: 'anticipation', label: 'Anticipation', value: 5, fillRatio: 0.7431 },
]

const VIEWBOX_SIZE = 360
const CENTER = VIEWBOX_SIZE / 2
const INNER_RADIUS = 22
const OUTER_RADIUS = 162
const MAX_FILL_RADIUS = 148
const WEDGE_GAP = 2.2
const LABEL_RADIUS = 122

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 25,
  mass: 0.75,
}

/** Zeldapro brand — maroon tracks, glowing red fills (matches homepage accents). */
const BRAND_RED = {
  trackStops: [
    { offset: '0%', color: '#0c0204' },
    { offset: '58%', color: '#140508' },
    { offset: '86%', color: '#280810' },
    { offset: '100%', color: '#3c1018' },
  ],
  baseStops: [
    { offset: '0%', color: '#0c0204' },
    { offset: '38%', color: '#1a060c' },
    { offset: '68%', color: '#6e1824' },
    { offset: '88%', color: '#c41e32' },
    { offset: '100%', color: '#ff6b6b' },
  ],
  bloomStops: [
    { offset: '0%', color: '#ffe8ea', opacity: 0.36 },
    { offset: '36%', color: '#ff6b6b', opacity: 0.44 },
    { offset: '70%', color: '#e5303f', opacity: 0.2 },
    { offset: '100%', color: '#0c0204', opacity: 0 },
  ],
  rimStops: [
    { offset: '0%', color: '#e5303f', opacity: 0.14 },
    { offset: '55%', color: '#e5303f', opacity: 0.5 },
    { offset: '88%', color: '#ff6b6b', opacity: 0.92 },
    { offset: '100%', color: '#ffe0e3', opacity: 0.96 },
  ],
  crispStops: [
    { offset: '0%', color: '#ff6b6b', opacity: 0.1 },
    { offset: '62%', color: '#ff6b6b', opacity: 0.34 },
    { offset: '90%', color: '#ffe0e3', opacity: 0.8 },
    { offset: '100%', color: '#ffe8ea', opacity: 1 },
  ],
  shadeFill: '#e5303f',
  strokeFocused: 'rgba(255, 224, 227, 0.48)',
  strokeIdle: 'rgba(229, 48, 63, 0.32)',
  labelPrimary: '#ffffff',
  labelSecondary: '#ffffff',
  labelStroke: '#1a0408',
  labelDimOpacity: 0.78,
  focusRing: 'focus-visible:ring-[#e5303f]/55',
  centerBg: 'rgba(12, 2, 4, 0.96)',
  centerText: '#fff6f6',
  centerShadow:
    'inset 0 -1px 2px rgba(255, 232, 234, 0.85), inset 0 -4px 10px rgba(229, 48, 63, 0.55), inset 0 0 0 1px rgba(229, 48, 63, 0.42), 0 4px 18px rgba(179, 18, 42, 0.45)',
} as const

/**
 * Generates an SVG path with a constant 9-command structure
 * (M, A, A, A, L, A, A, A, Z) so Framer Motion can smoothly morph `d`
 * across any radius or value change without structural mismatches.
 */
function createRoundedSectorPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number,
  halfGap: number,
  crIn: number,
  crOut: number
): string {
  const safeROut = Math.max(rIn + 2, rOut)
  const a1 = ((startDeg - 90) * Math.PI) / 180
  const a2 = ((endDeg - 90) * Math.PI) / 180
  const span = a2 - a1

  const pointAt = (r: number, angle: number): [number, number] => [
    cx + r * Math.cos(angle),
    cy + r * Math.sin(angle),
  ]

  let effectiveCrOut = Math.min(
    crOut,
    (safeROut - rIn) * 0.45,
    safeROut * span * 0.38
  )
  let effectiveCrIn = Math.min(
    crIn,
    (safeROut - rIn) * 0.45,
    rIn * span * 0.35
  )

  let rCo = safeROut - effectiveCrOut
  let offCo = Math.asin(
    Math.min(0.99, (halfGap + effectiveCrOut) / Math.max(rCo, 1e-3))
  )
  if (offCo * 2 >= span) {
    effectiveCrOut = Math.max(
      0.5,
      (safeROut * Math.sin(span / 2) - halfGap) / (1 + Math.sin(span / 2))
    )
    rCo = safeROut - effectiveCrOut
    offCo = Math.asin(
      Math.min(0.99, (halfGap + effectiveCrOut) / Math.max(rCo, 1e-3))
    )
  }

  let rCi = rIn + effectiveCrIn
  let offCi = Math.asin(
    Math.min(0.99, (halfGap + effectiveCrIn) / Math.max(rCi, 1e-3))
  )
  if (offCi * 2 >= span) {
    effectiveCrIn = Math.max(
      0.5,
      (rIn * Math.sin(span / 2) - halfGap) / (1 - Math.sin(span / 2))
    )
    rCi = rIn + effectiveCrIn
    offCi = Math.asin(
      Math.min(0.99, (halfGap + effectiveCrIn) / Math.max(rCi, 1e-3))
    )
  }

  const angCo1 = a1 + offCo
  const angCo2 = a2 - offCo
  const angCi1 = a1 + offCi
  const angCi2 = a2 - offCi

  const pOutStart = pointAt(safeROut, angCo1)
  const pOutEnd = pointAt(safeROut, angCo2)

  const cO2 = pointAt(rCo, angCo2)
  const pRad2Top: [number, number] = [
    cO2[0] + effectiveCrOut * -Math.sin(a2),
    cO2[1] + effectiveCrOut * Math.cos(a2),
  ]

  const cI2 = pointAt(rCi, angCi2)
  const pRad2Bot: [number, number] = [
    cI2[0] + effectiveCrIn * -Math.sin(a2),
    cI2[1] + effectiveCrIn * Math.cos(a2),
  ]

  const pInEnd = pointAt(rIn, angCi2)
  const pInStart = pointAt(rIn, angCi1)

  const cI1 = pointAt(rCi, angCi1)
  const pRad1Bot: [number, number] = [
    cI1[0] + effectiveCrIn * Math.sin(a1),
    cI1[1] - effectiveCrIn * Math.cos(a1),
  ]

  const cO1 = pointAt(rCo, angCo1)
  const pRad1Top: [number, number] = [
    cO1[0] + effectiveCrOut * Math.sin(a1),
    cO1[1] - effectiveCrOut * Math.cos(a1),
  ]

  const f = (n: number) => n.toFixed(2)

  return [
    `M ${f(pRad1Top[0])} ${f(pRad1Top[1])}`,
    `A ${f(effectiveCrOut)} ${f(effectiveCrOut)} 0 0 1 ${f(pOutStart[0])} ${f(pOutStart[1])}`,
    `A ${f(safeROut)} ${f(safeROut)} 0 0 1 ${f(pOutEnd[0])} ${f(pOutEnd[1])}`,
    `A ${f(effectiveCrOut)} ${f(effectiveCrOut)} 0 0 1 ${f(pRad2Top[0])} ${f(pRad2Top[1])}`,
    `L ${f(pRad2Bot[0])} ${f(pRad2Bot[1])}`,
    `A ${f(effectiveCrIn)} ${f(effectiveCrIn)} 0 0 1 ${f(pInEnd[0])} ${f(pInEnd[1])}`,
    `A ${f(rIn)} ${f(rIn)} 0 0 0 ${f(pInStart[0])} ${f(pInStart[1])}`,
    `A ${f(effectiveCrIn)} ${f(effectiveCrIn)} 0 0 1 ${f(pRad1Bot[0])} ${f(pRad1Bot[1])}`,
    'Z',
  ].join(' ')
}

export const EmotionWheel: FC<EmotionWheelProps> = ({
  segments = DEFAULT_EMOTION_SEGMENTS,
  maxValue = 12,
  size,
  className,
  activeId: controlledActiveId,
  defaultActiveId = null,
  enableBlurShade = true,
  enableMorphMotion = true,
  showCenterReadout = true,
  entranceBloom = false,
  entranceActive = true,
  onSegmentSelect,
  onSegmentHover,
  style,
  ...props
}) => {
  const uid = useId().replace(/:/g, '')
  const trackGradId = `emotion-wheel-track-${uid}`
  const blurFilterId = `emotion-wheel-blur-${uid}`
  const rimBlurFilterId = `emotion-wheel-rim-blur-${uid}`
  const labelShadowFilterId = `emotion-wheel-label-shadow-${uid}`

  const prefersReducedMotion = useReducedMotion()
  const useMotion = enableMorphMotion && !prefersReducedMotion

  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(
    defaultActiveId
  )

  const selectedId =
    controlledActiveId !== undefined ? controlledActiveId : internalSelectedId
  const focusedId = hoveredId ?? selectedId

  const computedSegments = useMemo(() => {
    const count = Math.max(1, segments.length)
    const stepDeg = 360 / count
    const halfGap = WEDGE_GAP / 2

    return segments.map((segment, index) => {
      const startDeg = index * stepDeg
      const endDeg = (index + 1) * stepDeg
      const midRad = ((startDeg + stepDeg / 2 - 90) * Math.PI) / 180
      const asymRad = ((startDeg + stepDeg * 0.64 - 90) * Math.PI) / 180

      const segmentMax = segment.maxValue ?? maxValue
      const ratio =
        segment.fillRatio !== undefined
          ? Math.max(0, Math.min(1, segment.fillRatio))
          : segmentMax > 0
            ? Math.max(0, Math.min(1, segment.value / segmentMax))
            : 0

      const baseFillRadius =
        INNER_RADIUS + ratio * (MAX_FILL_RADIUS - INNER_RADIUS)
      const isFocused = focusedId === segment.id
      const isDimmed = Boolean(focusedId && !isFocused)

      const targetFillRadius =
        isFocused && useMotion
          ? Math.min(OUTER_RADIUS - 3, baseFillRadius + 6)
          : baseFillRadius

      const targetOuterRadius =
        isFocused && useMotion ? OUTER_RADIUS + 5 : OUTER_RADIUS

      const initialFillPath = createRoundedSectorPath(
        CENTER,
        CENTER,
        INNER_RADIUS,
        INNER_RADIUS + 8,
        startDeg,
        endDeg,
        halfGap,
        7,
        8
      )

      const outerPath = createRoundedSectorPath(
        CENTER,
        CENTER,
        INNER_RADIUS,
        targetOuterRadius,
        startDeg,
        endDeg,
        halfGap,
        7,
        14
      )

      const fillPath = createRoundedSectorPath(
        CENTER,
        CENTER,
        INNER_RADIUS,
        targetFillRadius,
        startDeg,
        endDeg,
        halfGap,
        7,
        12
      )

      const labelRadius =
        isFocused && useMotion ? LABEL_RADIUS + 3 : LABEL_RADIUS
      const labelX = CENTER + labelRadius * Math.cos(midRad)
      const labelY = CENTER + labelRadius * Math.sin(midRad)

      const gradStartX = CENTER + INNER_RADIUS * Math.cos(midRad)
      const gradStartY = CENTER + INNER_RADIUS * Math.sin(midRad)
      const gradEndX = CENTER + targetFillRadius * Math.cos(midRad)
      const gradEndY = CENTER + targetFillRadius * Math.sin(midRad)

      const glowCenterX = CENTER + targetFillRadius * 0.94 * Math.cos(asymRad)
      const glowCenterY = CENTER + targetFillRadius * 0.94 * Math.sin(asymRad)
      const glowRadius = Math.max(36, (targetFillRadius - INNER_RADIUS) * 0.85)

      const safeSegId = `${uid}-${index}`

      return {
        index,
        segment,
        initialFillPath,
        outerPath,
        fillPath,
        labelX,
        labelY,
        gradStartX,
        gradStartY,
        gradEndX,
        gradEndY,
        glowCenterX,
        glowCenterY,
        glowRadius,
        clipId: `wedge-clip-${safeSegId}`,
        baseGradId: `wedge-base-${safeSegId}`,
        bloomGradId: `wedge-bloom-${safeSegId}`,
        rimGradId: `wedge-rim-${safeSegId}`,
        crispRimGradId: `wedge-crisp-${safeSegId}`,
        isFocused,
        isDimmed,
        hasVisibleFill: ratio > 0.02,
      }
    })
  }, [segments, maxValue, focusedId, useMotion, uid])

  const focusedSegment = useMemo(
    () => segments.find((s) => s.id === focusedId) ?? null,
    [segments, focusedId]
  )

  const handleHover = (segment: EmotionSegment | null) => {
    setHoveredId(segment?.id ?? null)
    onSegmentHover?.(segment)
  }

  const handleSelect = (segment: EmotionSegment) => {
    const nextId = selectedId === segment.id ? null : segment.id
    if (controlledActiveId === undefined) {
      setInternalSelectedId(nextId)
    }
    onSegmentSelect?.(nextId ? segment : null)
  }

  const transition = useMotion ? SPRING_TRANSITION : { duration: 0 }

  return (
    <div
      {...props}
      className={clsx(
        'relative inline-flex w-full max-w-[360px] aspect-square items-center justify-center bg-transparent select-none',
        className
      )}
      style={{
        ...(size ? { width: size, height: size, maxWidth: size } : {}),
        ...style,
      }}
    >
      <svg
        viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
        className="w-full h-full block overflow-visible"
        role="img"
        aria-label="Interactive capability wheel"
      >
        <defs>
          <radialGradient
            id={trackGradId}
            gradientUnits="userSpaceOnUse"
            cx={CENTER}
            cy={CENTER}
            r={OUTER_RADIUS}
          >
            {BRAND_RED.trackStops.map((stop) => (
              <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
            ))}
          </radialGradient>

          <filter
            id={blurFilterId}
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
          >
            <feGaussianBlur stdDeviation="8" result="blur" />
          </filter>

          <filter
            id={rimBlurFilterId}
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
          >
            <feGaussianBlur stdDeviation="3.5" />
          </filter>

          <filter
            id={labelShadowFilterId}
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feDropShadow
              dx="0"
              dy="0.5"
              stdDeviation="1.1"
              floodColor="#0a0204"
              floodOpacity="0.92"
            />
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="2.2"
              floodColor="#000000"
              floodOpacity="0.35"
            />
          </filter>

          {computedSegments.map(
            ({
              segment,
              initialFillPath,
              fillPath,
              gradStartX,
              gradStartY,
              gradEndX,
              gradEndY,
              glowCenterX,
              glowCenterY,
              glowRadius,
              clipId,
              baseGradId,
              bloomGradId,
              rimGradId,
              crispRimGradId,
              index,
            }) => (
              <Fragment key={segment.id}>
                <clipPath id={clipId}>
                  <motion.path
                    d={fillPath}
                    initial={useMotion ? { d: initialFillPath } : false}
                    animate={{ d: fillPath }}
                    transition={{
                      ...transition,
                      d: {
                        ...SPRING_TRANSITION,
                        delay: useMotion && !focusedId ? index * 0.03 : 0,
                      },
                    }}
                  />
                </clipPath>

                <linearGradient
                  id={baseGradId}
                  gradientUnits="userSpaceOnUse"
                  x1={gradStartX}
                  y1={gradStartY}
                  x2={gradEndX}
                  y2={gradEndY}
                >
                  {BRAND_RED.baseStops.map((stop) => (
                    <stop
                      key={stop.offset}
                      offset={stop.offset}
                      stopColor={stop.color}
                    />
                  ))}
                </linearGradient>

                <radialGradient
                  id={bloomGradId}
                  gradientUnits="userSpaceOnUse"
                  cx={glowCenterX}
                  cy={glowCenterY}
                  r={glowRadius}
                >
                  {BRAND_RED.bloomStops.map((stop) => (
                    <stop
                      key={stop.offset}
                      offset={stop.offset}
                      stopColor={stop.color}
                      stopOpacity={stop.opacity}
                    />
                  ))}
                </radialGradient>

                <linearGradient
                  id={rimGradId}
                  gradientUnits="userSpaceOnUse"
                  x1={gradStartX}
                  y1={gradStartY}
                  x2={gradEndX}
                  y2={gradEndY}
                >
                  {BRAND_RED.rimStops.map((stop) => (
                    <stop
                      key={stop.offset}
                      offset={stop.offset}
                      stopColor={stop.color}
                      stopOpacity={stop.opacity}
                    />
                  ))}
                </linearGradient>

                <linearGradient
                  id={crispRimGradId}
                  gradientUnits="userSpaceOnUse"
                  x1={gradStartX}
                  y1={gradStartY}
                  x2={gradEndX}
                  y2={gradEndY}
                >
                  {BRAND_RED.crispStops.map((stop) => (
                    <stop
                      key={stop.offset}
                      offset={stop.offset}
                      stopColor={stop.color}
                      stopOpacity={stop.opacity}
                    />
                  ))}
                </linearGradient>
              </Fragment>
            )
          )}
        </defs>

        {computedSegments.map(
          ({
            index,
            segment,
            initialFillPath,
            outerPath,
            fillPath,
            labelX,
            labelY,
            clipId,
            baseGradId,
            bloomGradId,
            rimGradId,
            crispRimGradId,
            isFocused,
            isDimmed,
            hasVisibleFill,
          }) => {
            const blurFilter =
              enableBlurShade && isDimmed ? 'blur(1.6px)' : 'blur(0px)'
            const groupOpacity = enableBlurShade && isDimmed ? 0.42 : 1

            const wedgeMorphTransition = {
              ...transition,
              d: {
                ...SPRING_TRANSITION,
                delay: useMotion && !focusedId ? index * 0.03 : 0,
              },
            }

            const labelLen = segment.label.length
            const labelFontSize =
              labelLen > 14 ? 8.75 : labelLen > 11 ? 9.75 : labelLen > 9 ? 10.25 : 11
            const labelYOffset = 12
            const bloomDelay =
              entranceBloom && useMotion ? index * 0.16 + 0.35 : index * 0.025
            const entranceOpen = !entranceBloom || entranceActive

            return (
              <motion.g
                key={segment.id}
                onMouseEnter={() => handleHover(segment)}
                onMouseLeave={() => handleHover(null)}
                onFocus={() => handleHover(segment)}
                onBlur={() => handleHover(null)}
                onClick={() => handleSelect(segment)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleSelect(segment)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={selectedId === segment.id}
                aria-label={`${segment.label}: ${segment.value}`}
                className={clsx(
                  'group cursor-pointer focus:outline-none focus-visible:ring-2',
                  BRAND_RED.focusRing
                )}
                initial={false}
                animate={{
                  scale: entranceOpen ? 1 : 0.05,
                  opacity: entranceOpen ? 1 : 0,
                }}
                whileTap={useMotion ? { scale: 0.97 } : undefined}
                transition={{
                  ...transition,
                  scale: {
                    type: 'spring',
                    stiffness: entranceBloom ? 105 : SPRING_TRANSITION.stiffness,
                    damping: entranceBloom ? 26 : SPRING_TRANSITION.damping,
                    mass: entranceBloom ? 1.05 : SPRING_TRANSITION.mass,
                    delay:
                      entranceBloom && entranceActive && useMotion && !focusedId
                        ? bloomDelay
                        : entranceBloom
                          ? 0
                          : useMotion && !focusedId
                            ? bloomDelay
                            : 0,
                  },
                  opacity: {
                    duration: entranceBloom ? 0.75 : 0.22,
                    ease: entranceBloom ? [0.22, 1, 0.36, 1] : 'easeOut',
                    delay:
                      entranceBloom && entranceActive && useMotion && !focusedId
                        ? bloomDelay
                        : 0,
                  },
                }}
                style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
              >
                <title>{`${segment.label}: ${segment.value}`}</title>

                <motion.g
                  initial={false}
                  animate={{
                    opacity: entranceOpen ? groupOpacity : 0,
                    filter: blurFilter,
                  }}
                  transition={{
                    ...transition,
                    opacity: {
                      duration: entranceBloom ? 0.65 : 0.22,
                      delay:
                        entranceBloom && entranceActive && useMotion && !focusedId
                          ? bloomDelay
                          : useMotion && !focusedId
                            ? index * 0.025
                            : 0,
                    },
                  }}
                  style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
                >
                  <AnimatePresence>
                    {enableBlurShade && isFocused && (
                      <motion.path
                        key={`${segment.id}-shade`}
                        d={fillPath}
                        fill={segment.color ?? BRAND_RED.shadeFill}
                        filter={`url(#${blurFilterId})`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        transition={transition}
                        style={{ pointerEvents: 'none' }}
                      />
                    )}
                  </AnimatePresence>

                  <motion.path
                    d={outerPath}
                    fill={`url(#${trackGradId})`}
                    stroke={
                      isFocused ? BRAND_RED.strokeFocused : BRAND_RED.strokeIdle
                    }
                    strokeWidth={isFocused ? 1.25 : 0.9}
                    initial={false}
                    animate={{
                      d: outerPath,
                      opacity: isFocused ? 1 : 0.96,
                    }}
                    transition={transition}
                  />

                  <motion.g
                    clipPath={`url(#${clipId})`}
                    initial={false}
                    animate={{
                      opacity:
                        entranceOpen && hasVisibleFill ? 1 : 0,
                    }}
                    transition={{
                      ...transition,
                      opacity: {
                        duration: entranceBloom ? 0.6 : 0.22,
                        delay:
                          entranceBloom && entranceActive && useMotion && !focusedId
                            ? bloomDelay
                            : 0,
                      },
                    }}
                  >
                    <motion.path
                      d={fillPath}
                      fill={segment.color ?? `url(#${baseGradId})`}
                      initial={useMotion ? { d: initialFillPath } : false}
                      animate={{ d: fillPath }}
                      transition={wedgeMorphTransition}
                    />

                    {!segment.color && (
                      <motion.path
                        d={fillPath}
                        fill={`url(#${bloomGradId})`}
                        initial={useMotion ? { d: initialFillPath } : false}
                        animate={{ d: fillPath }}
                        transition={wedgeMorphTransition}
                      />
                    )}

                    <motion.path
                      d={fillPath}
                      fill="none"
                      stroke={`url(#${rimGradId})`}
                      strokeWidth={11}
                      filter={`url(#${rimBlurFilterId})`}
                      initial={useMotion ? { d: initialFillPath } : false}
                      animate={{ d: fillPath }}
                      transition={wedgeMorphTransition}
                    />

                    <motion.path
                      d={fillPath}
                      fill="none"
                      stroke={`url(#${crispRimGradId})`}
                      strokeWidth={2}
                      initial={useMotion ? { d: initialFillPath } : false}
                      animate={{ d: fillPath }}
                      transition={wedgeMorphTransition}
                    />
                  </motion.g>
                </motion.g>

                <motion.g
                  filter={`url(#${labelShadowFilterId})`}
                  initial={false}
                  animate={{
                    x: labelX,
                    y: labelY,
                    scale: isFocused && useMotion ? 1.04 : 1,
                    opacity: !entranceOpen
                      ? 0
                      : enableBlurShade && isDimmed
                        ? BRAND_RED.labelDimOpacity
                        : 1,
                  }}
                  transition={{
                    ...transition,
                    opacity: {
                      duration: entranceBloom ? 0.7 : 0.22,
                      delay:
                        entranceBloom && entranceActive && useMotion && !focusedId
                          ? bloomDelay + 0.08
                          : 0,
                    },
                  }}
                  style={{ pointerEvents: 'none' }}
                >
                  <text
                    x="0"
                    y="-2"
                    textAnchor="middle"
                    fill={BRAND_RED.labelPrimary}
                    stroke={BRAND_RED.labelStroke}
                    strokeWidth={0.45}
                    paintOrder="stroke fill"
                    className="tabular-nums"
                    style={{
                      fontFamily:
                        'var(--font-body, Geist), Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      fontSize: '15px',
                      fontWeight: isFocused ? 600 : 500,
                      lineHeight: 1,
                    }}
                  >
                    {segment.value}
                  </text>
                  <text
                    x="0"
                    y={labelYOffset}
                    textAnchor="middle"
                    fill={BRAND_RED.labelSecondary}
                    stroke={BRAND_RED.labelStroke}
                    strokeWidth={0.4}
                    paintOrder="stroke fill"
                    style={{
                      fontFamily:
                        'var(--font-body, Geist), Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      fontSize: `${labelFontSize}px`,
                      fontWeight: 600,
                      lineHeight: 1.15,
                    }}
                  >
                    {segment.label}
                  </text>
                </motion.g>
              </motion.g>
            )
          }
        )}
      </svg>

      <AnimatePresence>
        {showCenterReadout && focusedSegment && (
          <motion.div
            key={focusedSegment.id}
            initial={
              useMotion
                ? { opacity: 0, scale: 0.78, filter: 'blur(4px)' }
                : { opacity: 0 }
            }
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={
              useMotion
                ? { opacity: 0, scale: 0.78, filter: 'blur(4px)' }
                : { opacity: 0 }
            }
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md"
              style={{
                backgroundColor: BRAND_RED.centerBg,
                color: BRAND_RED.centerText,
                boxShadow: BRAND_RED.centerShadow,
              }}
            >
              <span className="text-[11px] font-medium tabular-nums leading-none">
                {focusedSegment.value}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default EmotionWheel