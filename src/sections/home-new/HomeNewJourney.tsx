import { useGSAP } from '@gsap/react'
import clsx from 'clsx'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useMatchMobile } from '../../hooks/useMatchMobile'
import { Reveal } from '../../components/home-new/Reveal'
import { SectionAtmosphere } from '../../components/home-new/SectionAtmosphere'
import { Container } from '../../components/ui'
import { homeNewJourney } from '../../data/homeNew'

gsap.registerPlugin(ScrollTrigger)

const STAGE_MS = 6500
const STEP_COUNT = homeNewJourney.steps.length

export function HomeNewJourney() {
  const root = useRef<HTMLElement>(null)
  const timeline = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mobile = useMatchMobile()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = (mobile ? root.current : timeline.current) ?? root.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [mobile])

  useEffect(() => {
    if (reduce || paused || !visible || mobile) return

    const id = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % STEP_COUNT)
    }, STAGE_MS)

    return () => window.clearTimeout(id)
  }, [activeIndex, paused, reduce, visible, mobile])

  useGSAP(
    () => {
      if (reduce || mobile || !timeline.current) return
      const trigger = timeline.current
      const st = { trigger, start: 'top 88%', once: true }
      const ctx = gsap.context(() => {
        gsap.from('[data-hn-journey-rail]', {
          scaleX: 0,
          duration: 1.1,
          ease: 'power2.out',
          transformOrigin: 'left center',
          immediateRender: false,
          scrollTrigger: st,
        })
        gsap.from('[data-hn-journey-node]', {
          scale: 0,
          autoAlpha: 0,
          duration: 0.45,
          stagger: 0.12,
          ease: 'back.out(1.6)',
          immediateRender: false,
          scrollTrigger: st,
        })
        gsap.from('[data-hn-journey-drop]', {
          scaleY: 0,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: 'power2.out',
          transformOrigin: 'top center',
          immediateRender: false,
          scrollTrigger: st,
        })
        gsap.from('[data-hn-journey-card]', {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: st,
        })
        ScrollTrigger.refresh()
      }, timeline)
      return () => ctx.revert()
    },
    { scope: timeline, dependencies: [reduce, mobile] },
  )

  return (
    <SectionAtmosphere
      ref={root}
      id="journey"
      className="hn-journey-section scroll-mt-nav py-[clamp(4.5rem,9vw,7.5rem)]"
      tone="default"
    >
      <Container size="wide">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="hn-eyebrow text-xs font-semibold uppercase tracking-[0.18em]">
              {homeNewJourney.eyebrow}
            </p>
            <h2 className="hn-display mt-3 text-[clamp(2rem,4.5vw,3.25rem)]">
              {homeNewJourney.heading}
            </h2>
            <p className="hn-text-body mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
              {homeNewJourney.intro}
            </p>
          </div>
        </Reveal>

        <div
          ref={timeline}
          className="hn-journey-timeline relative mt-14 hidden lg:block"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span
            data-hn-journey-rail
            className="pointer-events-none absolute left-[4%] right-[4%] top-[1.65rem] z-[1] block h-px origin-left"
            aria-hidden
          />

          <ul className="grid grid-cols-4 gap-4 lg:gap-5">
            {homeNewJourney.steps.map((step, stepIndex) => {
              const isActive = stepIndex === activeIndex
              return (
                <li
                  key={step.title}
                  className={clsx(
                    'hn-journey-step relative flex flex-col items-center pt-1',
                    isActive && 'hn-journey-step--active',
                  )}
                >
                  <span
                    data-hn-journey-node
                    className="relative z-[2] block h-3.5 w-3.5 rounded-full ring-4 ring-[#EEF3FF]"
                    aria-hidden
                  />
                  <span
                    data-hn-journey-drop
                    className="mt-3 block h-14 w-px origin-top border-l border-dashed"
                    aria-hidden
                  />
                  <article
                    data-hn-journey-card
                    className="hn-journey-card mt-3 flex w-full min-h-[13.5rem] flex-col rounded-[1.25rem] px-4 py-6 text-center transition-[transform,background,border-color,box-shadow] duration-500 ease-out lg:min-h-[15rem] lg:px-5"
                  >
                    <h3 className="hn-journey-card__title font-heading text-lg font-semibold tracking-tight transition-colors duration-500 ease-out lg:text-xl">
                      {step.title}
                    </h3>
                    <span
                      className="hn-journey-card__rule mx-auto my-4 block h-px w-12 border-t border-dashed transition-[border-color] duration-500 ease-out"
                      aria-hidden
                    />
                    <p className="hn-journey-card__summary text-left text-sm leading-relaxed transition-colors duration-500 ease-out lg:text-center">
                      {step.summary}
                    </p>
                  </article>
                  <span className="mt-3 text-xs font-semibold tracking-[0.16em] transition-colors duration-500">
                    0{stepIndex + 1}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 lg:hidden">
          {homeNewJourney.steps.map((step, stepIndex) => {
            const isActive = stepIndex === activeIndex
            return (
              <li key={step.title}>
                <Reveal delay={stepIndex * 0.06}>
                  <article
                    className={clsx(
                      'hn-journey-card rounded-[1.25rem] px-5 py-6 transition-[background,border-color,box-shadow,transform] duration-500 ease-out',
                      isActive && 'hn-journey-card--active',
                    )}
                  >
                    <p className="text-xs font-semibold tracking-[0.16em]">0{stepIndex + 1}</p>
                    <h3 className="hn-journey-card__title mt-2 font-heading text-xl font-semibold">
                      {step.title}
                    </h3>
                    <span className="hn-journey-card__rule my-3 block h-px w-12 border-t border-dashed" aria-hidden />
                    <p className="hn-journey-card__summary text-sm leading-relaxed">{step.summary}</p>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </Container>
    </SectionAtmosphere>
  )
}