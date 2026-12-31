import clsx from 'clsx'
import { motion, useReducedMotion } from 'framer-motion'
import { AdvantageTabIcon } from '../../components/home-new/AdvantageTabIcon'
import { ArrowButton } from '../../components/home-new/ArrowButton'
import { useEffect, useId, useRef, useState } from 'react'
import { Container } from '../../components/ui'
import { homeNewAdvantage } from '../../data/homeNew'

const DURATION_MS = 6500
const TAB_COUNT = homeNewAdvantage.tabs.length

export function HomeNewAdvantage() {
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const reduce = useReducedMotion()
  const root = useRef<HTMLElement>(null)
  const baseId = useId()

  useEffect(() => {
    const node = root.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduce || paused || !visible) return

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const next = Math.min(1, elapsed / DURATION_MS)
      setProgress(next)

      if (next < 1) {
        frame = requestAnimationFrame(tick)
        return
      }

      setIndex((current) => (current + 1) % TAB_COUNT)
      setProgress(0)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [index, paused, reduce, visible])

  const selectTab = (tabIndex: number) => {
    setIndex(tabIndex)
    setProgress(0)
  }

  const progressScale = reduce ? 1 : progress

  return (
    <section
      ref={root}
      className="hn-partner-model-section hn-section-canvas relative overflow-hidden bg-white py-[clamp(4.5rem,9vw,7.5rem)]"
    >
      <Container size="wide" className="relative">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="lg:pt-2">
            <p className="hn-eyebrow text-xs font-semibold uppercase tracking-[0.18em]">
              {homeNewAdvantage.eyebrow}
            </p>
            <h2
              id={`${baseId}-heading`}
              className="hn-display mt-3 max-w-[12ch] text-[clamp(2.2rem,4.6vw,3.5rem)]"
            >
              {homeNewAdvantage.heading}
            </h2>
            <div className="mt-8 lg:mt-10">
              <ArrowButton href={homeNewAdvantage.exploreCta.href} tone="brand">
                {homeNewAdvantage.exploreCta.label}
              </ArrowButton>
            </div>
          </div>

          <div
            className="hn-advantage-card rounded-[1.75rem] border border-[var(--hn-border)] bg-[#f9fafc] p-2 shadow-[0_20px_50px_rgb(11_31_92/0.06)]"
            role="tablist"
            aria-labelledby={`${baseId}-heading`}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {homeNewAdvantage.tabs.map((tab, tabIndex) => {
              const selected = tabIndex === index
              return (
                <button
                  key={tab.id}
                  id={`${baseId}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-expanded={selected}
                  className={clsx(
                    'hn-advantage-item block w-full border-b border-[var(--hn-border)] text-left transition last:border-b-0',
                    selected ? 'hn-advantage-item--active' : 'hn-advantage-item--idle',
                  )}
                  onClick={() => selectTab(tabIndex)}
                >
                  <span className="flex gap-4 px-4 py-5 sm:px-5">
                    <AdvantageTabIcon tabId={tab.id} active={selected} />
                    <span className="min-w-0 flex-1">
                      <span
                        className={clsx(
                          'block font-heading text-lg font-medium tracking-tight sm:text-xl',
                          selected ? 'text-[#0b1a44]' : 'text-[#44506b]',
                        )}
                      >
                        {tab.title}
                      </span>
                      {selected ? (
                        <motion.span
                          key={`${tab.id}-${index}`}
                          initial={reduce ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="mt-3 block"
                        >
                          <span className="hn-text-body block text-sm leading-relaxed sm:text-base">
                            {tab.body}
                          </span>
                          <span
                            className="hn-advantage-progress-track mt-5 block h-[3px] w-full overflow-hidden rounded-full"
                            role="progressbar"
                            aria-valuenow={Math.round(progressScale * 100)}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label="Time until next advantage"
                          >
                            <span
                              className="hn-advantage-progress block h-full w-full origin-left"
                              style={{ transform: `scaleX(${progressScale})` }}
                            />
                          </span>
                        </motion.span>
                      ) : null}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}