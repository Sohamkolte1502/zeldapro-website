import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroIntroScope } from '../../animations/HeroIntroParts'
import { innovationPage } from '../../data/innovation'
import { contactHubPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'
import '../../styles/innovation-page.css'
import {
  CatalogHeroBoldChunk,
  CatalogHeroLabel,
  CatalogHeroLightChunk,
  CatalogHeroTitle,
} from './catalogHeroCopy'

export function InnovationCyeraHero() {
  const { headline, subtext } = innovationPage

  return (
    <section className="catalog-split-hero" aria-labelledby="innovation-hero-heading">
      <HeroIntroScope variant="catalog" className="catalog-split-hero__panels">
        <div
          data-hero="illust"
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
          <CatalogHeroLabel>{headline}</CatalogHeroLabel>
          <CatalogHeroTitle id="innovation-hero-heading">
            <CatalogHeroBoldChunk>Turn emerging technology</CatalogHeroBoldChunk>{' '}
            <CatalogHeroLightChunk>into evidence-led</CatalogHeroLightChunk>{' '}
            <CatalogHeroBoldChunk>decisions.</CatalogHeroBoldChunk>
          </CatalogHeroTitle>
          <p data-hero="lead" className="catalog-split-hero__lead">
            {subtext}
          </p>
          <Link
            data-hero="cta"
            to={contactHubPath()}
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