import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroIntroScope } from '../../animations/HeroIntroParts'
import { contactIndustryPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'
import {
  CatalogHeroBoldChunk,
  CatalogHeroLabel,
  CatalogHeroLightChunk,
  CatalogHeroTitle,
} from './catalogHeroCopy'

type IndustriesCyeraHeroProps = {
  description: string
}

export function IndustriesCyeraHero({ description }: IndustriesCyeraHeroProps) {
  return (
    <section className="catalog-split-hero" aria-labelledby="industries-hero-heading">
      <HeroIntroScope variant="catalog" className="catalog-split-hero__panels">
        <div
          data-hero="illust"
          className="catalog-split-hero__illust catalog-split-hero__illust--industries"
        >
          <img
            src="/images/industries-hero.svg"
            alt="Hot-air balloons with different patterns rising over hills"
            className="block h-full min-h-full w-full object-cover object-center"
            width={600}
            height={760}
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="catalog-split-hero__content">
          <CatalogHeroLabel>Industries</CatalogHeroLabel>
          <CatalogHeroTitle id="industries-hero-heading">
            <CatalogHeroBoldChunk>Domain understanding.</CatalogHeroBoldChunk>{' '}
            <CatalogHeroLightChunk>Technology that moves</CatalogHeroLightChunk>{' '}
            <CatalogHeroBoldChunk>business forward.</CatalogHeroBoldChunk>
          </CatalogHeroTitle>
          <p data-hero="lead" className="catalog-split-hero__lead">
            {description}
          </p>
          <Link
            data-hero="cta"
            to={contactIndustryPath()}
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