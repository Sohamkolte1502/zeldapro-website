import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { innovationPage } from '../../data/innovation'
import { contactHubPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'
import '../../styles/innovation-page.css'

export function InnovationCyeraHero() {
  const { headline, subtext } = innovationPage

  return (
    <section className="catalog-split-hero" aria-labelledby="innovation-hero-heading">
      <div className="catalog-split-hero__panels">
        <div
          className="catalog-split-hero__illust catalog-split-hero__illust--innovation"
          aria-hidden
        >
          <img
            src="/images/innovation-hero.svg"
            alt=""
            className="h-full w-full object-cover"
            width={600}
            height={760}
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="catalog-split-hero__content">
          <p className="catalog-split-hero__label">{headline}</p>
          <h1 id="innovation-hero-heading" className="catalog-split-hero__title">
            <b>Turn emerging technology</b>{' '}
            <span className="catalog-split-hero__title-light">into evidence-led</span>{' '}
            <b>decisions.</b>
          </h1>
          <p className="catalog-split-hero__lead">{subtext}</p>
          <Link to={contactHubPath()} className="catalog-split-hero__cta group">
            <span className="catalog-split-hero__cta-label">Talk to our experts</span>
            <span className="catalog-split-hero__cta-icon" aria-hidden>
              <ArrowRight size={16} strokeWidth={2.25} className="text-[#0B1530]" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}