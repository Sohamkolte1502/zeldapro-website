import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowButton } from '../../components/home-new/ArrowButton'
import { HeroIllustration } from '../../components/home-new/HeroIllustration'
import { Container } from '../../components/ui'
import { homeNewHero } from '../../data/homeNew'

export function HomeNewHero() {
  const reduceMotion = useReducedMotion()
  /** Default visible until client knows motion preference (avoids opacity-0 flash). */
  const animateHero = reduceMotion === false

  return (
    <section
      className={clsx(
        'hn-hero relative isolate min-h-svh overflow-hidden bg-[#0d2163] text-white',
        !animateHero && 'hn-hero--static',
      )}
    >
      <HeroIllustration />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(8,29,41,0.88)_0%,rgba(8,29,41,0.48)_38%,rgba(232,72,85,0.1)_58%,rgba(8,29,41,0.06)_72%,transparent_100%)]"
        aria-hidden
      />
      <div className="relative z-10">
        <Container
          size="wide"
          className="flex min-h-svh flex-col justify-end pb-16 pt-28 sm:pb-20 lg:justify-center lg:pb-0 lg:pt-28"
        >
          <h1 className="hn-display max-w-[16ch] text-[clamp(2.7rem,6.4vw,5.1rem)]">
            <span
              className={clsx(
                'block font-semibold',
                animateHero && 'hn-hero-copy hn-hero-copy--lead',
              )}
            >
              {homeNewHero.lead}
            </span>
            <span
              className={clsx(
                'mt-1 block font-light text-white/88',
                animateHero && 'hn-hero-copy hn-hero-copy--rest',
              )}
            >
              {homeNewHero.rest}
            </span>
          </h1>
          <p
            className={clsx(
              'mt-6 max-w-xl text-base leading-relaxed text-white/78 sm:text-lg',
              animateHero && 'hn-hero-copy hn-hero-copy--sub',
            )}
          >
            {homeNewHero.subline}
          </p>
          <div
            className={clsx(
              'mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center',
              animateHero && 'hn-hero-copy hn-hero-copy--actions',
            )}
          >
            <ArrowButton href={homeNewHero.primary.href}>
              {homeNewHero.primary.label}
            </ArrowButton>
            <Link
              to={homeNewHero.secondary.href}
              className="link-underline text-sm font-semibold text-white/90"
            >
              {homeNewHero.secondary.label}
            </Link>
          </div>
        </Container>
      </div>
    </section>
  )
}