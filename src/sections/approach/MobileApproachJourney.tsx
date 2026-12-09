import { useGSAP } from '@gsap/react'
import clsx from 'clsx'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { Container } from '../../components/ui'
import { approachCopy, approachStages } from './approachStages'
import { buildConceptTimeline } from './buildConceptTimeline'
import { ConceptTransformScene } from './ConceptTransformScene'

export function MobileApproachJourney({
  reduceMotion,
}: {
  reduceMotion: boolean
}) {
  const containerRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useGSAP(
    () => {
      if (!containerRef.current) return
      const tl = buildConceptTimeline(containerRef.current, { paused: true })
      tl.progress(approachStages[0].focusProgress)
      timelineRef.current = tl
    },
    { scope: containerRef },
  )

  const handleSelectStage = (index: number) => {
    setActiveIndex(index)
    const tl = timelineRef.current
    if (!tl) return
    const targetProgress = approachStages[index].focusProgress

    if (reduceMotion) {
      tl.progress(targetProgress)
      return
    }

    gsap.to(tl, {
      progress: targetProgress,
      duration: 0.65,
      ease: 'power3.out',
      overwrite: true,
    })
  }

  const activeStage = approachStages[activeIndex]

  return (
    <section
      id="how-we-work"
      ref={containerRef}
      className="scroll-mt-nav overflow-x-clip bg-surface-0 py-14 text-ink"
    >
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-600">
            {approachCopy.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-2xl text-brand-950 sm:text-3xl">
            {approachCopy.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
            {approachCopy.subline}
          </p>
        </div>

        {/* Touch-friendly 5-stage selector */}
        <div
          role="tablist"
          aria-label="Delivery journey stages"
          className="mt-6 grid grid-cols-5 gap-1.5"
        >
          {approachStages.map((stage, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={stage.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectStage(idx)}
                className={clsx(
                  'flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center transition-colors',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-600',
                  isActive
                    ? 'border-electric-600 bg-white shadow-sm'
                    : 'border-line bg-surface-50 text-ink-muted hover:bg-white',
                )}
              >
                <span
                  className={clsx(
                    'font-heading text-[11px] font-semibold tabular-nums',
                    isActive ? 'text-[#8b1e3f]' : 'text-ink-subtle',
                  )}
                >
                  {stage.number}
                </span>
                <span
                  className={clsx(
                    'mt-0.5 truncate text-[11px] font-semibold',
                    isActive ? 'text-brand-950' : 'text-ink-muted',
                  )}
                >
                  {stage.title}
                </span>
              </button>
            )
          })}
        </div>

        {/* Interactive Concept Scene */}
        <div className="mt-5">
          <ConceptTransformScene reduceMotion={reduceMotion} />
        </div>

        {/* Active Stage Explanation */}
        <div className="mt-5 border-t border-line pt-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-heading text-xs font-semibold tabular-nums tracking-[0.14em] text-[#8b1e3f]">
              {activeStage.number} — {activeStage.title.toUpperCase()}
            </span>
            <span className="text-xs font-medium text-ink-subtle">
              Stage {activeStage.number} of 05
            </span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
            {activeStage.summary}
          </p>

          <ul className="mt-4 space-y-2" aria-label="Key activities">
            {activeStage.activities.map((activity) => (
              <li
                key={activity}
                className="flex items-center gap-2.5 text-xs font-medium text-brand-950 sm:text-sm"
              >
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-electric-600"
                />
                {activity}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
