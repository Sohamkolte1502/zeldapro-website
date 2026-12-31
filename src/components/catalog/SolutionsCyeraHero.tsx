import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroIntroScope } from '../../animations/HeroIntroParts'
import { contactSolutionsPath } from '../../utils/contactPaths'
import HeroBackground from '../HeroBackground'
import PageMorph from '../PageMorph'
import '../../styles/catalog-split-hero.css'
import '../../styles/catalog-morph-hero.css'
import {
  CatalogHeroBoldChunk,
  CatalogHeroLabel,
  CatalogHeroLightChunk,
  CatalogHeroTitle,
} from './catalogHeroCopy'

type SolutionsCyeraHeroProps = {
  description: string
}

export function SolutionsCyeraHero({ description }: SolutionsCyeraHeroProps) {
  return (
    <section className="catalog-split-hero" aria-labelledby="solutions-hero-heading">
      <HeroIntroScope variant="catalog" className="catalog-split-hero__panels">
        <div
          data-hero="illust"
          className="catalog-split-hero__illust catalog-split-hero__illust--solutions"
        >
          <HeroBackground />
          <div className="catalog-split-hero__morph-wrap">
            <PageMorph set="ai" />
          </div>
        </div>
        <div className="catalog-split-hero__content">
          <CatalogHeroLabel>AI Solutions</CatalogHeroLabel>
          <CatalogHeroTitle id="solutions-hero-heading">
            <CatalogHeroBoldChunk>Adaptable AI</CatalogHeroBoldChunk>{' '}
            <CatalogHeroLightChunk>solutions shaped to</CatalogHeroLightChunk>{' '}
            <CatalogHeroBoldChunk>your operating environment</CatalogHeroBoldChunk>
          </CatalogHeroTitle>
          <p data-hero="lead" className="catalog-split-hero__lead">
            {description}
          </p>
          <Link
            data-hero="cta"
            to={contactSolutionsPath()}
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