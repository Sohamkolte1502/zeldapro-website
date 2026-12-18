import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroIntroScope } from '../../animations/HeroIntroParts'
import { contactServicesPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'
import '../../styles/services-page.css'
import {
  CatalogHeroBoldChunk,
  CatalogHeroLabel,
  CatalogHeroLightChunk,
  CatalogHeroTitle,
} from './catalogHeroCopy'

type ServicesCyeraHeroProps = {
  description: string
}

export function ServicesCyeraHero({ description }: ServicesCyeraHeroProps) {
  return (
    <section className="catalog-split-hero" aria-labelledby="services-hero-heading">
      <HeroIntroScope variant="catalog" className="catalog-split-hero__panels">
        <div
          data-hero="illust"
          className="catalog-split-hero__illust catalog-split-hero__illust--services"
        >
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
          <CatalogHeroLabel>Services</CatalogHeroLabel>
          <CatalogHeroTitle id="services-hero-heading">
            <CatalogHeroBoldChunk>AI &amp; technology</CatalogHeroBoldChunk>{' '}
            <CatalogHeroLightChunk>services built around</CatalogHeroLightChunk>{' '}
            <CatalogHeroBoldChunk>real business outcomes</CatalogHeroBoldChunk>
          </CatalogHeroTitle>
          <p data-hero="lead" className="catalog-split-hero__lead">
            {description}
          </p>
          <Link
            data-hero="cta"
            to={contactServicesPath()}
            className="catalog-split-hero__cta zp-magnetic group"
          >
            <span className="catalog-split-hero__cta-label">Talk to our experts</span>
            <span className="catalog-split-hero__cta-icon" aria-hidden>
              <ArrowRight size={16} strokeWidth={2.25} className="text-[#0B1530]" />
            </span>
          </Link>
        </div>
      </HeroIntroScope>
    </section>
  )
}