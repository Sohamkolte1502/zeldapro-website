import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import { motion, type MotionValue } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HeroIntroScope, HeroMaskLine } from '../../../animations/HeroIntroParts'
import { ArrowButton } from '../../home-new/ArrowButton'
import { contactFormPath } from '../../../utils/contactPaths'
import { getIndustryHeroImage } from './industryHeroImages'

export type ResolveHeroImage = (slug: string) => string | null

export type DetailHeroBreadcrumb = {
  parentLabel: string
  currentLabel: string
}

export type DetailCurtainMotion = {
  y: MotionValue<number>
  opacity: MotionValue<number>
  scale: MotionValue<number>
}

export type DetailHeroProps = {
  slug: string
  headline: string
  description: string
  breadcrumb: DetailHeroBreadcrumb
  contactHref?: string
  resolveHeroImage?: ResolveHeroImage
  curtainMotion?: DetailCurtainMotion
  fillSticky?: boolean
  /** Slow zoom-out on hero background (service detail pages). */
  heroBackgroundZoom?: boolean
  /** Home-new brand gradient CTA (AI solution detail). */
  contactCta?: 'default' | 'brand'
}

function HeroMedia({
  slug,
  resolveHeroImage,
  heroBackgroundZoom = false,
}: {
  slug: string
  resolveHeroImage: ResolveHeroImage
  heroBackgroundZoom?: boolean
}) {
  const src = resolveHeroImage(slug)
  const dev = import.meta.env.DEV

  if (src) {
    if (heroBackgroundZoom) {
      return (
        <div
          key={slug}
          data-hero="illust"
          className="detail-hero-bg-layer detail-hero-bg-layer--zoom"
          aria-hidden
        >
          <div className="detail-hero-bg-layer__zoom">
            <img
              src={src}
              alt=""
              width={2400}
              height={1100}
              className="detail-hero-bg-layer__media"
              decoding="async"
            />
          </div>
        </div>
      )
    }

    return (
      <div data-hero="illust" className="detail-hero-bg-layer" aria-hidden>
        <img
          src={src}
          alt=""
          width={2400}
          height={1100}
          className="detail-hero-bg-layer__media"
          decoding="async"
        />
      </div>
    )
  }

  return (
    <div className="detail-hero-bg-layer bg-[#0B1424]">
      <svg
        className="absolute inset-0 h-full w-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <pattern
            id={`detail-placeholder-grid-${slug}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#38bdf8"
              strokeOpacity="0.2"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#detail-placeholder-grid-${slug})`}
        />
      </svg>
      {dev ? (
        <p className="absolute inset-0 flex items-center justify-center text-sm text-on-dark-muted/40">
          Image coming soon
        </p>
      ) : null}
    </div>
  )
}

function HeroContent({
  headline,
  description,
  breadcrumb,
  contactHref = contactFormPath(),
  contactCta = 'default',
  curtainMotion,
}: {
  headline: string
  description: string
  breadcrumb: DetailHeroBreadcrumb
  contactHref?: string
  contactCta?: 'default' | 'brand'
  curtainMotion?: DetailCurtainMotion
}) {
  const categoryLabel = breadcrumb.parentLabel.toUpperCase()
  const nameLabel = breadcrumb.currentLabel.toUpperCase()

  const inner = (
    <div className="detail-hero-copy w-full text-left">
      <nav aria-label="Breadcrumb">
        <p className="detail-hero-breadcrumb">
          <HeroMaskLine role="label">
            {categoryLabel} / {nameLabel}
          </HeroMaskLine>
        </p>
      </nav>
      <div className="detail-hero-divider" aria-hidden />
      <h1 className="detail-hero-headline">
        <HeroMaskLine as="span">{headline}</HeroMaskLine>
      </h1>
      <p data-hero="lead" className="detail-hero-description">
        {description}
      </p>
      {contactCta === 'brand' ? (
        <div data-hero="cta" className="detail-hero-cta">
          <ArrowButton
            href={contactHref}
            tone="brand"
            className="min-h-14 text-base sm:text-lg"
          >
            Let&apos;s talk
          </ArrowButton>
        </div>
      ) : (
        <Link
          data-hero="cta"
          to={contactHref}
          className="detail-hero-cta zp-magnetic group inline-flex items-center gap-4 text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-400"
        >
          <span className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            Let&apos;s talk
          </span>
          <span
            className="inline-flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full bg-white text-brand-950 shadow-lg shadow-black/30 transition-opacity group-hover:opacity-90 sm:h-14 sm:w-14"
            aria-hidden
          >
            <ArrowRight size={23} strokeWidth={2.25} />
          </span>
        </Link>
      )}
    </div>
  )

  if (curtainMotion) {
    return (
      <motion.div
        className="w-full"
        style={{
          y: curtainMotion.y,
          opacity: curtainMotion.opacity,
          scale: curtainMotion.scale,
        }}
      >
        {inner}
      </motion.div>
    )
  }

  return inner
}

export function DetailHero({
  slug,
  headline,
  description,
  breadcrumb,
  contactHref = contactFormPath(),
  resolveHeroImage = getIndustryHeroImage,
  curtainMotion,
  fillSticky = false,
  heroBackgroundZoom = false,
  contactCta = 'default',
}: DetailHeroProps) {
  const heightClass = fillSticky
    ? 'detail-hero-header detail-hero-header--sticky h-full'
    : 'detail-hero-header'

  return (
    <header
      className={clsx(
        'dark-surface relative flex flex-col overflow-hidden bg-brand-900 text-on-dark',
        heightClass,
      )}
    >
      <HeroIntroScope
        variant="detail"
        className="detail-hero-overlay hero-section-overlay detail-hero-shell relative flex min-h-0 flex-1 flex-col"
      >
        <HeroMedia
          slug={slug}
          resolveHeroImage={resolveHeroImage}
          heroBackgroundZoom={heroBackgroundZoom}
        />

        <div className="absolute inset-0 z-10 flex items-center">
          <div className="detail-hero-container w-full py-10 sm:py-12 lg:py-16">
            <HeroContent
              headline={headline}
              description={description}
              breadcrumb={breadcrumb}
              contactHref={contactHref}
              contactCta={contactCta}
              curtainMotion={curtainMotion}
            />
          </div>
        </div>
      </HeroIntroScope>
    </header>
  )
}