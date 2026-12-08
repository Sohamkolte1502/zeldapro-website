import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contactSolutionsPath } from '../../utils/contactPaths'
import { FloatingIslandsScene } from '../scenes/FloatingIslandsScene'
import '../../styles/catalog-split-hero.css'

type SolutionsCyeraHeroProps = {
  description: string
}

export function SolutionsCyeraHero({ description }: SolutionsCyeraHeroProps) {
  return (
    <section className="catalog-split-hero" aria-labelledby="solutions-hero-heading">
      <div className="catalog-split-hero__panels">
        <div className="catalog-split-hero__illust catalog-split-hero__illust--solutions">
          <FloatingIslandsScene />
        </div>
        <div className="catalog-split-hero__content">
          <p className="catalog-split-hero__label">AI Solutions</p>
          <h1 id="solutions-hero-heading" className="catalog-split-hero__title">
            <b>Adaptable AI</b>{' '}
            <span className="catalog-split-hero__title-light">solutions shaped to</span>{' '}
            <b>your operating environment</b>
          </h1>
          <p className="catalog-split-hero__lead">{description}</p>
          <Link to={contactSolutionsPath()} className="catalog-split-hero__cta group">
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