import gsap from 'gsap'
import { useEffect, useRef, type RefObject } from 'react'
import { scrollState } from './scrollState'

const RED = '#B51224'
const BLUE = '#123D80'
const GRAPHITE = '#202329'
const SECONDARY = '#4a4d54'

export const SWATCH_QUESTION = 'Can I return an item I bought online?'
export const SWATCH_ANSWER =
  'Yes. Online purchases can be returned if they are unused and in original packaging.'

const weaveStyle = {
  backgroundColor: '#FBFBF9',
  backgroundImage: `
    repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(32,35,41,0.04) 3px, rgba(32,35,41,0.04) 4px),
    repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(32,35,41,0.04) 3px, rgba(32,35,41,0.04) 4px)
  `,
}

const mono = "ui-monospace, 'Cascadia Code', 'Segoe UI Mono', monospace"
const bodyFont = "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)"

const BUBBLE_D =
  'M 24 108 Q 12 108 12 122 L 12 172 Q 12 186 24 186 L 248 186 Q 260 186 260 172 L 260 122 Q 260 108 248 108 Z'

function seg(a: number, b: number, t: number): number {
  return Math.max(0, Math.min(1, (t - a) / (b - a)))
}

export function beat1Progress(story: number, beat1: readonly [number, number]): number {
  return seg(beat1[0], beat1[1], story)
}

type SwatchBodyProps = {
  swatchRef: RefObject<HTMLDivElement | null>
  frameMaskRef: RefObject<SVGPathElement | null>
  bubblePathRef: RefObject<SVGPathElement | null>
  questionVisRef: RefObject<HTMLSpanElement | null>
  answerVisRef: RefObject<HTMLSpanElement | null>
  chip1Ref: RefObject<HTMLSpanElement | null>
  chip2Ref: RefObject<HTMLSpanElement | null>
  swatchWidth: string
  settled?: boolean
  finished?: boolean
}

function SwatchBody({
  swatchRef,
  frameMaskRef,
  bubblePathRef,
  questionVisRef,
  answerVisRef,
  chip1Ref,
  chip2Ref,
  swatchWidth,
  settled,
  finished,
}: SwatchBodyProps) {
  const chipStyle = {
    fontFamily: bodyFont,
    backgroundColor: 'rgba(18,61,128,0.1)',
    color: BLUE,
    border: `1px solid ${BLUE}`,
  }

  return (
    <div
      ref={swatchRef}
      className="relative overflow-visible rounded-sm"
      style={{
        width: swatchWidth,
        aspectRatio: '460 / 300',
        maxHeight: 'min(58svh, 440px)',
        minHeight: 280,
        boxShadow: '0 14px 40px rgba(32,35,41,0.12), 0 2px 8px rgba(32,35,41,0.06)',
        opacity: settled === false ? 0 : 1,
        transform: settled === false ? 'translateY(24px) rotate(-3deg)' : 'translateY(0) rotate(-1.2deg)',
        ...weaveStyle,
      }}
    >
      <p
        className="absolute left-4 top-3 z-10 max-w-[85%] text-[10px] leading-snug tracking-[0.06em]"
        style={{ color: BLUE, fontFamily: mono }}
      >
        BUILT · SECURED · CONNECTED
      </p>

      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 320 240" aria-hidden>
        <defs>
          <mask id="swatch-frame-mask-live">
            <rect width="100%" height="100%" fill="black" />
            <path
              ref={frameMaskRef}
              d="M 12 28 H 308 V 212 H 12 Z"
              fill="none"
              stroke="white"
              strokeWidth={14}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={finished ? 0 : 1}
            />
          </mask>
        </defs>
        <rect
          x={12}
          y={28}
          width={296}
          height={184}
          fill="none"
          stroke={BLUE}
          strokeWidth={2}
          strokeDasharray="6 4"
          mask="url(#swatch-frame-mask-live)"
        />
        <path
          ref={bubblePathRef}
          d={BUBBLE_D}
          fill="rgba(181,18,36,0.06)"
          stroke={RED}
          strokeWidth={1.8}
          strokeDasharray="6 4"
          pathLength={1}
          strokeDashoffset={finished ? 0 : 1}
        />
      </svg>

      <div className="relative z-10 flex h-full flex-col px-[clamp(1rem,4%,1.35rem)] pb-5 pt-11">
        <p
          className="mb-3 min-h-[2.5em] text-[clamp(15px,1.35vw,17px)] leading-[1.5]"
          style={{ color: GRAPHITE, fontFamily: bodyFont }}
          aria-hidden
        >
          <span ref={questionVisRef}>{finished ? SWATCH_QUESTION : ''}</span>
        </p>
        <div
          className="mb-auto max-w-[96%] rounded-md px-3 py-2.5"
          style={{ backgroundColor: 'rgba(181,18,36,0.05)' }}
        >
          <p
            className="text-[clamp(14px,1.25vw,16px)] leading-[1.5]"
            style={{ color: GRAPHITE, fontFamily: bodyFont }}
            aria-hidden
          >
            <span ref={answerVisRef}>{finished ? SWATCH_ANSWER : ''}</span>
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <span
            ref={chip1Ref}
            className="inline-flex w-fit max-w-full rounded-md px-3 py-1.5 text-[clamp(11px,1.1vw,13px)] leading-snug"
            style={{ ...chipStyle, opacity: finished ? 1 : 0 }}
          >
            Source: Returns Policy, section 2
          </span>
          <span
            ref={chip2Ref}
            className="inline-flex w-fit max-w-full rounded-md px-3 py-1.5 text-[clamp(11px,1.1vw,13px)] leading-snug"
            style={{ ...chipStyle, opacity: finished ? 1 : 0 }}
          >
            Escalates to a person when unsure
          </span>
        </div>
      </div>
    </div>
  )
}

type Props = {
  variant: 'live' | 'fallback'
  beat1Opacity?: number
  beat1Range: readonly [number, number]
}

export function Beat1AnswersSwatch({ variant, beat1Opacity = 1, beat1Range }: Props) {
  const swatchRef = useRef<HTMLDivElement>(null)
  const frameMaskRef = useRef<SVGPathElement>(null)
  const bubblePathRef = useRef<SVGPathElement>(null)
  const questionVisRef = useRef<HTMLSpanElement>(null)
  const answerVisRef = useRef<HTMLSpanElement>(null)
  const chip1Ref = useRef<HTMLSpanElement>(null)
  const chip2Ref = useRef<HTMLSpanElement>(null)
  const footerRef = useRef<HTMLParagraphElement>(null)
  const playedRef = useRef(false)

  const swatchWidth = '100%'

  useEffect(() => {
    if (variant !== 'live') return

    const qVis = questionVisRef.current
    const aVis = answerVisRef.current
    const frameMask = frameMaskRef.current
    const bubble = bubblePathRef.current
    const chip1 = chip1Ref.current
    const chip2 = chip2Ref.current
    const footer = footerRef.current
    if (!qVis || !aVis || !frameMask || !bubble || !chip1 || !chip2 || !footer) return

    const state = { q: 0, a: 0, bubble: 0, frame: 0 }

    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
    tl.to(state, {
      frame: 1,
      duration: 1.1,
      onUpdate: () => {
        frameMask.style.strokeDashoffset = String(1 - state.frame)
      },
    })
      .to(
        state,
        {
          q: 1,
          duration: 1.4,
          onUpdate: () => {
            qVis.textContent = SWATCH_QUESTION.slice(0, Math.floor(state.q * SWATCH_QUESTION.length))
          },
        },
        '+=0.15',
      )
      .to(
        state,
        {
          bubble: 1,
          duration: 0.9,
          onUpdate: () => {
            bubble.style.strokeDashoffset = String(1 - state.bubble)
          },
        },
        '+=0.1',
      )
      .to(
        state,
        {
          a: 1,
          duration: 1.8,
          onUpdate: () => {
            aVis.textContent = SWATCH_ANSWER.slice(0, Math.floor(state.a * SWATCH_ANSWER.length))
          },
        },
        '-=0.4',
      )
      .fromTo(chip1, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' })
      .fromTo(chip2, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '+=0.2')
      .fromTo(footer, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '+=0.2')

    let raf = 0
    const tick = () => {
      const bp = beat1Progress(scrollState.story, beat1Range)
      const swatch = swatchRef.current
      if (swatch) {
        const settle = seg(0, 0.15, bp)
        swatch.style.opacity = String(settle * beat1Opacity)
        swatch.style.transform = `translateY(${24 * (1 - settle)}px) rotate(${-3 + 1.8 * settle}deg)`
      }

      if (bp > 0.2 && !playedRef.current) {
        playedRef.current = true
        tl.play()
      } else if (bp < 0.1) {
        if (playedRef.current) tl.reverse()
        playedRef.current = false
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      tl.kill()
    }
  }, [variant, beat1Opacity, beat1Range])

  const tags = (
    <>
      <p className="mb-2 text-[11px] tracking-[0.06em]" style={{ color: RED, fontFamily: mono }}>
        ENTERPRISE GENERATIVE AI · Answers from your data
      </p>
      <p className="mb-4 text-[11px]" style={{ color: SECONDARY, fontFamily: mono }}>
        Illustrative example · 1 of 6 AI solutions
      </p>
    </>
  )

  const a11y = (
    <>
      <span className="sr-only">{SWATCH_QUESTION}</span>
      <span className="sr-only">{SWATCH_ANSWER}</span>
    </>
  )

  if (variant === 'fallback') {
    return (
      <div className="w-full">
        {tags}
        {a11y}
        <SwatchBody
          swatchRef={swatchRef}
          frameMaskRef={frameMaskRef}
          bubblePathRef={bubblePathRef}
          questionVisRef={questionVisRef}
          answerVisRef={answerVisRef}
          chip1Ref={chip1Ref}
          chip2Ref={chip2Ref}
          swatchWidth={swatchWidth}
          settled
          finished
        />
        <p className="mt-4 text-[10px] tracking-[0.04em]" style={{ color: SECONDARY, fontFamily: mono }}>
          BUILT WITH: Data Engineering · Cloud &amp; DevOps · Cybersecurity &amp; Trust
        </p>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col gap-3" style={{ opacity: beat1Opacity }}>
      <div className="flex flex-col gap-1.5">
        <p className="text-[clamp(10px,1vw,12px)] leading-snug tracking-[0.05em]" style={{ color: RED, fontFamily: mono }}>
          ENTERPRISE GENERATIVE AI · Answers from your data
        </p>
        <p className="text-[clamp(10px,1vw,12px)] leading-snug" style={{ color: SECONDARY, fontFamily: mono }}>
          Illustrative example · 1 of 6 AI solutions
        </p>
      </div>
      {a11y}
      <SwatchBody
        swatchRef={swatchRef}
        frameMaskRef={frameMaskRef}
        bubblePathRef={bubblePathRef}
        questionVisRef={questionVisRef}
        answerVisRef={answerVisRef}
        chip1Ref={chip1Ref}
        chip2Ref={chip2Ref}
        swatchWidth={swatchWidth}
        settled={false}
      />
      <p
        ref={footerRef}
        className="max-w-full text-[clamp(9px,0.95vw,11px)] leading-snug tracking-[0.04em] opacity-0"
        style={{ color: SECONDARY, fontFamily: mono }}
      >
        BUILT WITH: Data Engineering · Cloud &amp; DevOps · Cybersecurity &amp; Trust
      </p>
    </div>
  )
}