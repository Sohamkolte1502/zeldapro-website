import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { useMatchMobile } from '../../hooks/useMatchMobile'
import { Reveal } from '../../components/home-new/Reveal'
import { SectionAtmosphere } from '../../components/home-new/SectionAtmosphere'
import { Container } from '../../components/ui'
import { homeNewJourney } from '../../data/homeNew'

gsap.registerPlugin(ScrollTrigger)

export function HomeNewJourney() {
  const root = useRef<HTMLElement>(null)
  const timeline = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mobile = useMatchMobile()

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
      className="scroll-mt-nav py-[clamp(4.5rem,9vw,7.5rem)]"
      tone="muted"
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

        <div ref={timeline} className="hn-journey-timeline relative mt-14 hidden lg:block">
          <span
            data-hn-journey-rail
            className="pointer-events-none absolute left-[4%] right-[4%] top-[1.65rem] z-[1] block h-px origin-left bg-[var(--hn-violet)]"
            aria-hidden
          />

          <ul className="grid grid-cols-4 gap-4 lg:gap-5">
            {homeNewJourney.steps.map((step, stepIndex) => (
              <li key={step.title} className="relative flex flex-col items-center pt-1">
                <span
                  data-hn-journey-node
                  className="relative z-[2] block h-3.5 w-3.5 rounded-full bg-[var(--hn-violet)] ring-4 ring-[var(--hn-tint)]"
                  aria-hidden
                />
                <span
                  data-hn-journey-drop
                  className="mt-3 block h-14 w-px origin-top border-l border-dashed border-[var(--hn-teal-mid)]"
                  aria-hidden
                />
                <article
                  data-hn-journey-card
                  className="hn-journey-card mt-3 flex w-full min-h-[13.5rem] flex-col rounded-[1.25rem] bg-[var(--hn-teal-deep)] px-4 py-6 text-center text-white transition duration-300 hover:-translate-y-1 hover:bg-[var(--hn-teal-mid)] lg:min-h-[15rem] lg:px-5"
                >
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-white lg:text-xl">
                    {step.title}
                  </h3>
                  <span className="mx-auto my-4 block h-px w-12 border-t border-dashed border-white/45" aria-hidden />
                  <p className="text-left text-sm leading-relaxed text-white/90 lg:text-center">
                    {step.summary}
                  </p>
                </article>
                <span className="mt-3 text-xs font-semibold tracking-[0.16em] text-[var(--hn-teal-mid)]">
                  0{stepIndex + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 lg:hidden">
          {homeNewJourney.steps.map((step, stepIndex) => (
            <li key={step.title}>
              <Reveal delay={stepIndex * 0.06}>
                <article className="hn-journey-card rounded-[1.25rem] bg-[var(--hn-teal-deep)] px-5 py-6 text-white">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[var(--hn-teal-light)]">
                    0{stepIndex + 1}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-white">{step.title}</h3>
                  <span className="my-3 block h-px w-12 border-t border-dashed border-white/45" aria-hidden />
                  <p className="text-sm leading-relaxed text-white/88">{step.summary}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </SectionAtmosphere>
  )
}