import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HeroIntroScope, HeroMaskLine } from '../../animations/HeroIntroParts'
import { ArrowButton } from '../../components/home-new/ArrowButton'
import { HeroIllustration } from '../../components/home-new/HeroIllustration'
import { HeroSceneMobile } from '../../components/home-new/HeroSceneMobile'
import { Container } from '../../components/ui'
import { homeNewHero } from '../../data/homeNew'

export function HomeNewHero() {
  const reduceMotion = useReducedMotion()
  const animateHero = reduceMotion === false

  return (
    <>
      <HeroIntroScope
        variant="home"
        as="section"
        className={clsx(
          'hn-hero hn-hero--mobile relative overflow-x-clip lg:hidden',
          !animateHero && 'hn-hero--static',
        )}
        aria-label="Hero"
      >
        <div className="hn-hero-phone md:hidden">
          <HeroSceneMobile heroIntroIllust />
          <div className="hn-hero-phone__frame">
            <div className="hn-hero-phone__copy">
              <HeroCopyContent variant="phone" />
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="hn-hero-mobile__copy relative z-10">
            <Container size="wide" className="px-5 pb-8 pt-6">
              <HeroCopyContent />
            </Container>
          </div>
          <HeroIllustration layout="stacked" mobileLite heroIntroIllust />
        </div>
      </HeroIntroScope>

      <HeroIntroScope
        variant="home"
        as="section"
        className={clsx(
          'hn-hero hn-hero--desktop relative isolate hidden min-h-svh overflow-hidden bg-[#0a081f] text-white lg:block',
          !animateHero && 'hn-hero--static',
        )}
        aria-label="Hero"
      >
        <HeroIllustration layout="backdrop" heroIntroIllust />
        <HeroDesktopOverlay />
        <div className="relative z-10">
          <Container
            size="wide"
            className="flex min-h-svh flex-col justify-center pb-0 pt-28"
          >
            <HeroCopyContent />
          </Container>
        </div>
      </HeroIntroScope>
    </>
  )
}

type HeroCopyVariant = 'default' | 'phone'

function HeroCopyContent({ variant = 'default' }: { variant?: HeroCopyVariant }) {
  const showActions = variant === 'default' || variant === 'phone'

  return (
    <>
      <h1 className="hn-display max-w-[16ch] text-[clamp(2.7rem,6.4vw,5.1rem)]">
        <HeroMaskLine className="block font-semibold" as="span">
          {homeNewHero.lead}
        </HeroMaskLine>
        <HeroMaskLine className="mt-1 block font-light text-white/88" as="span">
          {homeNewHero.rest}
        </HeroMaskLine>
      </h1>
      <p
        data-hero="lead"
        className="mt-6 max-w-xl text-base leading-relaxed text-white/78 sm:text-lg"
      >
        {homeNewHero.subline}
      </p>
      {showActions ? (
        <div
          data-hero="cta"
          className={clsx(
            variant === 'phone'
              ? 'hn-hero-phone__actions'
              : 'mt-8 flex w-full max-w-md flex-col items-stretch gap-3 lg:max-w-none lg:flex-row lg:items-center lg:gap-5',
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
      ) : null}
    </>
  )
}

function HeroDesktopOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(8,12,32,0.92)_0%,rgba(12,18,48,0.52)_40%,rgba(18,14,42,0.12)_62%,transparent_100%)]"
      aria-hidden
    />
  )
}