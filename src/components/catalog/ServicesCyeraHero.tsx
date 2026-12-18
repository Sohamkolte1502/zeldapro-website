import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contactServicesPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'
import '../../styles/services-page.css'

type ServicesCyeraHeroProps = {
  description: string
}

export function ServicesCyeraHero({ description }: ServicesCyeraHeroProps) {
  return (
    <section className="catalog-split-hero" aria-labelledby="services-hero-heading">
      <div className="catalog-split-hero__panels">
        <div className="catalog-split-hero__illust catalog-split-hero__illust--services">
          <img
            src="/images/services-hero.svg"
            alt="Nine connected stones floating over calm water"
            className="h-full w-full object-cover"
            width={600}
            height={760}
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="catalog-split-hero__content">
          <p className="catalog-split-hero__label">Services</p>
          <h1 id="services-hero-heading" className="catalog-split-hero__title">
            <b>AI &amp; technology</b>{' '}
            <span className="catalog-split-hero__title-light">services built around</span>{' '}
            <b>real business outcomes</b>
          </h1>
          <p className="catalog-split-hero__lead">{description}</p>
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
