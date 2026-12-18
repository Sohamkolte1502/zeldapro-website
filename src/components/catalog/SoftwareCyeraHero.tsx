import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroIntroScope } from '../../animations/HeroIntroParts'
import { softwarePage } from '../../data/software'
import { contactServicesPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'
import '../../styles/software-page.css'
import {
  CatalogHeroBoldChunk,
  CatalogHeroLabel,
  CatalogHeroLightChunk,
  CatalogHeroTitle,
} from './catalogHeroCopy'

export function SoftwareCyeraHero() {
  const { eyebrow, subtext } = softwarePage

  return (
    <section className="catalog-split-hero" aria-labelledby="software-hero-heading">
      <HeroIntroScope variant="catalog" className="catalog-split-hero__panels">
        <div
          data-hero="illust"
          className="catalog-split-hero__illust catalog-split-hero__illust--software"
        >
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
          <CatalogHeroLabel>{eyebrow}</CatalogHeroLabel>
          <CatalogHeroTitle id="software-hero-heading">
            <CatalogHeroBoldChunk>Custom software,</CatalogHeroBoldChunk>{' '}
            <CatalogHeroLightChunk>platforms,</CatalogHeroLightChunk>{' '}
            <CatalogHeroBoldChunk>integration</CatalogHeroBoldChunk>
          </CatalogHeroTitle>
          <p data-hero="lead" className="catalog-split-hero__lead">
            {subtext}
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