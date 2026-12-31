import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { useMatchMobile } from '../../hooks/useMatchMobile'
import { OutcomeIllustration } from '../../components/home-new/OutcomeIllustration'
import { Reveal } from '../../components/home-new/Reveal'
import { SectionAtmosphere } from '../../components/home-new/SectionAtmosphere'
import { Container } from '../../components/ui'
import { homeNewOutcomes } from '../../data/homeNew'

gsap.registerPlugin(ScrollTrigger)

export function HomeNewOutcomes() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const mobile = useMatchMobile()

  useGSAP(
    () => {
      if (reduce || mobile) return
      const ctx = gsap.context(() => {
        gsap.utils.toArray<SVGGeometryElement>('[data-hn-outcome-stroke]').forEach((el, i) => {
          const len =
            'getTotalLength' in el && typeof el.getTotalLength === 'function'
              ? el.getTotalLength()
              : 120
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
          gsap.to(el, {
            strokeDashoffset: 0,
            duration: 1.05,
            delay: i * 0.04,
            ease: 'power2.out',
            scrollTrigger: { trigger: root.current, start: 'top 76%' },
          })
        })
        gsap.from('[data-hn-outcome-col]', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: root.current, start: 'top 78%' },
        })
      }, root)
      return () => ctx.revert()
    },
    { scope: root, dependencies: [reduce, mobile] },
  )

  return (
    <SectionAtmosphere
      ref={root}
      tone="muted"
      hideDecor
      className="hn-outcomes-section bg-white pb-[clamp(4.5rem,9vw,7.5rem)]"
    >
      <Container size="wide">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="hn-eyebrow text-xs font-semibold uppercase tracking-[0.18em]">
              {homeNewOutcomes.eyebrow}
            </p>
            <h2 className="hn-display mt-3 text-[clamp(2rem,4.2vw,3.1rem)]">
              {homeNewOutcomes.heading}
            </h2>
          </div>
        </Reveal>
        <ul className="hn-outcomes-grid mt-16 grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-0">
          {homeNewOutcomes.cards.map((card, index) => (
            <li
              key={card.title}
              data-hn-outcome-col
              className="hn-outcome-col px-4 text-center sm:px-6 lg:border-l lg:border-[#E2E8F0] lg:first:border-l-0"
            >
              <div
                className={`hn-outcome-icon-wrap mx-auto grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full ${
                  index % 2 === 0 ? 'bg-[#e8f0ff]' : 'bg-[#fdecef]'
                }`}
              >
                <OutcomeIllustration index={index} />
              </div>
              <h3 className="mt-7 font-heading text-lg font-semibold tracking-tight sm:text-xl">
                {card.title}
              </h3>
              <p className="hn-text-body mx-auto mt-3 max-w-[22ch] leading-relaxed">
                {card.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </SectionAtmosphere>
  )
}