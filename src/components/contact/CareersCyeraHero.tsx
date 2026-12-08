import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { careersPageCopy } from '../../data/careersPage'
import '../../styles/catalog-split-hero.css'
import '../../styles/careers-split-hero.css'
import type { ReactNode } from 'react'
import { CareersDoorIllustration } from './CareersDoorIllustration'

type CareersCyeraHeroProps = {
  onStartApplication: () => void
  breadcrumb?: ReactNode
}

export function CareersCyeraHero({ onStartApplication, breadcrumb }: CareersCyeraHeroProps) {
  const { eyebrow, headline, subhead } = careersPageCopy
  const headlineParts = headline.split('. ')
  const headlineLead = headlineParts[0] ? `${headlineParts[0]}.` : headline
  const headlineRest = headlineParts.slice(1).join('. ')

  return (
    <section className="catalog-split-hero careers-split-hero" aria-labelledby="careers-hero-heading">
      {breadcrumb ? <div className="careers-split-hero__breadcrumb">{breadcrumb}</div> : null}
      <div className="catalog-split-hero__panels">
        <div className="catalog-split-hero__illust careers-split-hero__illust">
          <CareersDoorIllustration />
        </div>
        <div className="catalog-split-hero__content careers-split-hero__content">
          <p className="catalog-split-hero__label">{eyebrow}</p>
          <h1 id="careers-hero-heading" className="catalog-split-hero__title">
            <b>{headlineLead}</b>
            {headlineRest ? (
              <>
                {' '}
                <span className="catalog-split-hero__title-light">{headlineRest}</span>
              </>
            ) : null}
          </h1>
          <p className="catalog-split-hero__lead">{subhead}</p>
          <div className="careers-split-hero__actions">
            <button
              type="button"
              onClick={onStartApplication}
              className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3 text-sm font-semibold text-on-dark shadow-md transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              Start your application
              <ArrowDown size={18} aria-hidden />
            </button>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:border-electric-500/40 hover:text-electric-600"
            >
              Our story
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}