import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { softwarePage } from '../../data/software'
import { contactServicesPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'
import '../../styles/software-page.css'

export function SoftwareCyeraHero() {
  const { eyebrow, subtext } = softwarePage

  return (
    <section className="catalog-split-hero" aria-labelledby="software-hero-heading">
      <div className="catalog-split-hero__panels">
        <div className="catalog-split-hero__illust catalog-split-hero__illust--software">
          <img
            src="/images/software-hero.svg"
            alt="Connected floating platforms with building blocks falling into place"
            className="h-full w-full object-cover"
            width={600}
            height={760}
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="catalog-split-hero__content">
          <p className="catalog-split-hero__label">{eyebrow}</p>
          <h1 id="software-hero-heading" className="catalog-split-hero__title">
            <b>Custom software,</b>{' '}
            <span className="catalog-split-hero__title-light">platforms,</span>{' '}
            <b>integration</b>
          </h1>
          <p className="catalog-split-hero__lead">{subtext}</p>
          <Link to={contactServicesPath()} className="catalog-split-hero__cta group">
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